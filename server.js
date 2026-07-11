import express from 'express'
import fs from 'node:fs'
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

// key pool — synced into the database on every startup (already-present and
// claimed keys are left untouched). More can also be added at runtime via
// POST /api/admin/keys
const KEY_SEED = [
  'f5378d19d17ac0f65d60702e',
  '068511c96ef3b5863a353a8c',
  '93afb47475242a585e332106',
  'e39802d35859d873e66ce737',
  '5979784d7d0e2dfdd05fb444',
  '86822c769c7938e4362bb5e9',
  '0d129ec1ad7796349dd9c157',
  '6d92dd02359855040ae0e76f',
  '7a9ffb01502e297225a866ba',
  '6413ac124c8c4bc04ba5d900',
  '85c93a12a8f55f6d178f0fe9',
  '049619aad8ea1ef730c9678e',
  '42e3ff45f3a86b11ae70e0de',
  '5d9617f736241da3f73fc7e0',
  '21d975cc2be36cb9ba5e7dd4',
  'fb7a9af179c5ad23a01855e3',
  'e8bac6c7e78b9d6694f1ae3b',
  '26bcc2a1bf7ed9f726c6d7e4',
  'ef83546521257d2834144457',
  '5d6d46deb1e3b0bf8f907760',
  '9459ed30a1e76a4ada956790',
  'dcb5d7c1c8d60306180cad4b',
  '5aae48f783c0e401dd20e07f',
  'eb8b1be7863423f2647ee63d',
  '14e71e591420388e4291d113',
]

// extra keys loaded from newkeys.json (a flat JSON array of key strings),
// merged into the seed above. Deduped, missing/invalid file is ignored.
function loadExtraKeys() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'newkeys.json'), 'utf8')
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map(String).filter(Boolean)
  } catch {
    return []
  }
}

const ALL_KEYS = [...new Set([...KEY_SEED, ...loadExtraKeys()])]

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
    CREATE TABLE IF NOT EXISTS claimed_keys (
      code TEXT PRIMARY KEY,
      claimed_by TEXT NOT NULL,
      claimed_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS progress (
      session_id TEXT PRIMARY KEY,
      completed INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS stats (
      name TEXT PRIMARY KEY,
      value BIGINT NOT NULL DEFAULT 0
    )
  `)
  // migrate: any keys claimed under the old scheme move out of the pool
  await pool.query(`
    INSERT INTO claimed_keys (code, claimed_by, claimed_at)
    SELECT code, claimed_by, COALESCE(claimed_at, now())
    FROM keys WHERE claimed_by IS NOT NULL
    ON CONFLICT DO NOTHING
  `)
  await pool.query('DELETE FROM keys WHERE claimed_by IS NOT NULL')
  // purge the old placeholder keys
  await pool.query("DELETE FROM keys WHERE code LIKE 'OSAMA-%'")
  // sync the pool: insert new keys, but never re-add a key that was claimed
  let added = 0
  for (const code of ALL_KEYS) {
    const r = await pool.query(
      `INSERT INTO keys (code)
       SELECT $1
       WHERE NOT EXISTS (SELECT 1 FROM claimed_keys WHERE code = $1)
       ON CONFLICT DO NOTHING`,
      [code]
    )
    added += r.rowCount
  }
  const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM keys')
  console.log(`database ready — ${added} keys added, ${rows[0].n} available in pool`)
}

const dbRequired = (res) => {
  if (!pool) {
    res.status(503).json({ error: 'key system is not configured' })
    return false
  }
  return true
}

/* ---------------- DISCORD WEBHOOK + STATS ---------------- */

async function bumpStat(name) {
  await pool.query(
    `INSERT INTO stats (name, value) VALUES ($1, 1)
     ON CONFLICT (name) DO UPDATE SET value = stats.value + 1`,
    [name]
  )
  const { rows } = await pool.query('SELECT name, value FROM stats')
  return Object.fromEntries(rows.map((r) => [r.name, Number(r.value)]))
}

const DISCORD_WEBHOOK_URL =
  process.env.DISCORD_WEBHOOK_URL ||
  'https://discord.com/api/webhooks/1523501406567403683/asf5vWIQiC8c2qxeLYQUjjUxn_lWhMlA3DoYPsyT_xVRxedb5AOUgdIzKMl9PIdR2-tQ'

// fire-and-forget so webhook latency never slows down API responses
function sendWebhook(embed) {
  const url = DISCORD_WEBHOOK_URL
  if (!url) return
  fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ embeds: [embed] }),
  }).catch((err) => console.warn('webhook failed:', err.message))
}

const statsFooter = (s) => ({
  text: `✅ ${s.completions ?? 0} completed · ❌ ${s.failures ?? 0} failed`,
})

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
      `SELECT code FROM claimed_keys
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
    if (!data.valid) {
      const stats = await bumpStat('failures')
      sendWebhook({
        title: '❌ Checkpoint failed',
        description: `Session \`${String(session).slice(0, 8)}\` submitted an invalid token.`,
        color: 0xed4245,
        footer: statsFooter(stats),
        timestamp: new Date().toISOString(),
      })
      return res.status(403).json({ error: 'invalid token' })
    }

    const q = await pool.query(
      `INSERT INTO progress (session_id, completed) VALUES ($1, 1)
       ON CONFLICT (session_id)
       DO UPDATE SET completed = LEAST(progress.completed + 1, 3), updated_at = now()
       RETURNING completed`,
      [session]
    )
    const stats = await bumpStat('completions')
    sendWebhook({
      title: '✅ Checkpoint completed',
      description: `Session \`${String(session).slice(0, 8)}\` finished checkpoint **${q.rows[0].completed}/3**.`,
      color: 0x57f287,
      footer: statsFooter(stats),
      timestamp: new Date().toISOString(),
    })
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
      `SELECT code FROM claimed_keys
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

    // atomically delete one key from the pool and archive it as claimed
    const claim = await pool.query(
      `WITH picked AS (
         DELETE FROM keys
         WHERE code = (
           SELECT code FROM keys LIMIT 1 FOR UPDATE SKIP LOCKED
         )
         RETURNING code
       )
       INSERT INTO claimed_keys (code, claimed_by)
       SELECT code, $1 FROM picked
       RETURNING code`,
      [session]
    )
    if (!claim.rows.length) return res.status(410).json({ error: 'out of keys' })

    await pool.query('DELETE FROM progress WHERE session_id = $1', [session])
    const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM keys')
    sendWebhook({
      title: '🔑 Key claimed',
      description: `Session \`${String(session).slice(0, 8)}\` claimed a key — **${rows[0].n}** keys left in the pool.`,
      color: 0xff2d9b,
      timestamp: new Date().toISOString(),
    })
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
        `INSERT INTO keys (code)
         SELECT $1
         WHERE NOT EXISTS (SELECT 1 FROM claimed_keys WHERE code = $1)
         ON CONFLICT DO NOTHING`,
        [String(code)]
      )
      added += r.rowCount
    }
    const { rows } = await pool.query('SELECT COUNT(*)::int AS available FROM keys')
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

/* ---------------- LIBRARY SCRIPT ----------------
   Serves library.lua as raw Lua so it can be run directly with
   loadstring(game:HttpGet('https://osamahub.xyz/library'))() */

const LIBRARY_PATH = path.join(__dirname, 'library.lua')

app.get('/library', (_req, res) => {
  fs.readFile(LIBRARY_PATH, 'utf8', (err, lua) => {
    if (err) {
      console.error('library read failed:', err)
      return res.status(500).type('text/plain').send('-- library unavailable')
    }
    res
      .status(200)
      .set('content-type', 'text/plain; charset=utf-8')
      .set('cache-control', 'no-cache')
      .send(lua)
  })
})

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
