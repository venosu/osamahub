import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

// Production server: serves the built site from dist/, proxies the
// Roblox + work.ink APIs, and runs the key-system API backed by Postgres.

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json())

/* ---------------- DATABASE ---------------- */

const pool = process.env.DATABASE_URL
  ? new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes('localhost')
        ? false
        : { rejectUnauthorized: false },
    })
  : null

// starter keys inserted only when the keys table is empty —
// add real ones via POST /api/admin/keys
const KEY_SEED = [
  'OSAMA-7F3K-92LM-XQ4D',
  'OSAMA-2N8V-D5RT-KW9A',
  'OSAMA-M4XZ-81QP-JC6E',
  'OSAMA-9GH2-VB7N-TR5S',
  'OSAMA-K3WD-6YUF-PM8B',
]

async function initDb() {
  if (!pool) {
    console.warn('DATABASE_URL not set — key system API disabled')
    return
  }
  await pool.query(`
    CREATE TABLE IF NOT EXISTS keys (
      code TEXT PRIMARY KEY,
      claimed_by TEXT,
      claimed_at TIMESTAMPTZ
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS progress (
      session_id TEXT PRIMARY KEY,
      completed INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `)
  const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM keys')
  if (rows[0].n === 0) {
    for (const code of KEY_SEED) {
      await pool.query('INSERT INTO keys (code) VALUES ($1) ON CONFLICT DO NOTHING', [code])
    }
    console.log(`seeded ${KEY_SEED.length} starter keys`)
  }
  console.log('database ready')
}

const dbRequired = (res) => {
  if (!pool) {
    res.status(503).json({ error: 'key system is not configured' })
    return false
  }
  return true
}

/* ---------------- KEY SYSTEM API ---------------- */

// current progress + any key claimed in the last 24h
app.get('/api/progress', async (req, res) => {
  if (!dbRequired(res)) return
  const session = String(req.query.session ?? '')
  if (!session) return res.status(400).json({ error: 'missing session' })
  try {
    const prog = await pool.query(
      'SELECT completed FROM progress WHERE session_id = $1',
      [session]
    )
    const claimed = await pool.query(
      `SELECT code FROM keys
       WHERE claimed_by = $1 AND claimed_at > now() - interval '24 hours'`,
      [session]
    )
    res.json({
      completed: prog.rows[0]?.completed ?? 0,
      key: claimed.rows[0]?.code ?? null,
    })
  } catch (err) {
    console.error('progress error:', err)
    res.status(500).json({ error: 'database error' })
  }
})

// complete a checkpoint: verify the work.ink token server-side (single use)
app.post('/api/checkpoint', async (req, res) => {
  if (!dbRequired(res)) return
  const { session, token } = req.body ?? {}
  if (!session || !token) return res.status(400).json({ error: 'missing session or token' })
  try {
    const check = await fetch(
      `https://work.ink/_api/v2/token/isValid/${encodeURIComponent(token)}?deleteToken=1`,
      { headers: { accept: 'application/json', 'user-agent': 'OsamaHub/1.0' } }
    )
    const data = await check.json().catch(() => ({}))
    if (!data.valid) return res.status(403).json({ error: 'invalid token' })

    const q = await pool.query(
      `INSERT INTO progress (session_id, completed) VALUES ($1, 1)
       ON CONFLICT (session_id)
       DO UPDATE SET completed = LEAST(progress.completed + 1, 3), updated_at = now()
       RETURNING completed`,
      [session]
    )
    res.json({ completed: q.rows[0].completed })
  } catch (err) {
    console.error('checkpoint error:', err)
    res.status(500).json({ error: 'verification failed' })
  }
})

// claim a key after all 3 checkpoints; progress resets on claim
app.post('/api/claim', async (req, res) => {
  if (!dbRequired(res)) return
  const { session } = req.body ?? {}
  if (!session) return res.status(400).json({ error: 'missing session' })
  try {
    // re-issue the same key instead of burning a second one
    const existing = await pool.query(
      `SELECT code FROM keys
       WHERE claimed_by = $1 AND claimed_at > now() - interval '24 hours'`,
      [session]
    )
    if (existing.rows.length) return res.json({ key: existing.rows[0].code })

    const prog = await pool.query(
      'SELECT completed FROM progress WHERE session_id = $1',
      [session]
    )
    if ((prog.rows[0]?.completed ?? 0) < 3) {
      return res.status(403).json({ error: 'checkpoints not completed' })
    }

    const claim = await pool.query(
      `UPDATE keys SET claimed_by = $1, claimed_at = now()
       WHERE code = (
         SELECT code FROM keys WHERE claimed_by IS NULL
         LIMIT 1 FOR UPDATE SKIP LOCKED
       )
       RETURNING code`,
      [session]
    )
    if (!claim.rows.length) return res.status(410).json({ error: 'out of keys' })

    await pool.query('DELETE FROM progress WHERE session_id = $1', [session])
    res.json({ key: claim.rows[0].code })
  } catch (err) {
    console.error('claim error:', err)
    res.status(500).json({ error: 'database error' })
  }
})

// add keys: POST /api/admin/keys  {"keys": ["KEY-1", "KEY-2"]}
// with header  x-admin-secret: <ADMIN_SECRET env var>
app.post('/api/admin/keys', async (req, res) => {
  if (!dbRequired(res)) return
  if (!process.env.ADMIN_SECRET || req.headers['x-admin-secret'] !== process.env.ADMIN_SECRET) {
    return res.status(401).json({ error: 'unauthorized' })
  }
  const keys = Array.isArray(req.body?.keys) ? req.body.keys : []
  if (!keys.length) return res.status(400).json({ error: 'no keys provided' })
  try {
    let added = 0
    for (const code of keys) {
      const r = await pool.query(
        'INSERT INTO keys (code) VALUES ($1) ON CONFLICT DO NOTHING',
        [String(code)]
      )
      added += r.rowCount
    }
    const { rows } = await pool.query(
      'SELECT COUNT(*)::int AS available FROM keys WHERE claimed_by IS NULL'
    )
    res.json({ added, available: rows[0].available })
  } catch (err) {
    console.error('admin error:', err)
    res.status(500).json({ error: 'database error' })
  }
})

/* ---------------- EXTERNAL API PROXIES ---------------- */

const PROXIES = {
  '/rbx-apis': 'https://apis.roblox.com',
  '/rbx-games': 'https://games.roblox.com',
  '/rbx-thumbs': 'https://thumbnails.roblox.com',
  '/workink': 'https://work.ink',
}

for (const [prefix, target] of Object.entries(PROXIES)) {
  app.use(prefix, async (req, res) => {
    try {
      const upstream = await fetch(target + req.url, {
        headers: {
          accept: 'application/json',
          'user-agent': 'OsamaHub/1.0',
        },
      })
      res
        .status(upstream.status)
        .set('content-type', upstream.headers.get('content-type') ?? 'application/json')
        .send(Buffer.from(await upstream.arrayBuffer()))
    } catch {
      res.status(502).json({ error: 'upstream request failed' })
    }
  })
}

/* ---------------- STATIC SITE ---------------- */

app.use(express.static(path.join(__dirname, 'dist')))

// SPA fallback so /get-key (and any other client route) serves the app
app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const port = process.env.PORT || 10000
initDb()
  .catch((err) => console.error('database init failed:', err))
  .finally(() => {
    app.listen(port, () => {
      console.log(`OsamaHub running on port ${port}`)
    })
  })
