import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Roblox APIs don't allow browser CORS, so we proxy them through the dev server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    proxy: {
      '/rbx-apis': {
        target: 'https://apis.roblox.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/rbx-apis/, ''),
      },
      '/rbx-games': {
        target: 'https://games.roblox.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/rbx-games/, ''),
      },
      '/rbx-thumbs': {
        target: 'https://thumbnails.roblox.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/rbx-thumbs/, ''),
      },
      '/workink': {
        target: 'https://work.ink',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/workink/, ''),
      },
      // key-system API — run `npm start` alongside `npm run dev` to use it locally
      '/api': {
        target: 'http://localhost:10000',
        changeOrigin: true,
      },
    },
  },
})
