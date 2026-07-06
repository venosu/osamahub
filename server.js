import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Production server: serves the built site from dist/ and proxies the
// Roblox + work.ink APIs (same prefixes as the Vite dev proxy).

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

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

app.use(express.static(path.join(__dirname, 'dist')))

// SPA fallback so /get-key (and any other client route) serves the app
app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const port = process.env.PORT || 10000
app.listen(port, () => {
  console.log(`OsamaHub running on port ${port}`)
})
