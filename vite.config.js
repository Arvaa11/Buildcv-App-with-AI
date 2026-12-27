import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// =====================================================
// LOCAL /api SUPPORT
// Vercel runs files in /api as serverless functions in
// production. This plugin runs the same handlers under
// `npm run dev` so the AI features work locally.
// =====================================================

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
      if (data.length > 1_000_000) {
        reject(new Error('Body too large'))
        req.destroy()
      }
    })
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {})
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

function localApi(env) {
  return {
    name: 'buildcv-local-api',
    configureServer(server) {
      // Make .env values available to the handlers
      for (const [key, value] of Object.entries(env)) {
        if (key.startsWith('GEMINI_')) process.env[key] = value
      }

      server.middlewares.use('/api', async (req, res, next) => {
        const route = (req.url || '').split('?')[0].replace(/^\//, '')

        // Only plain route names, never paths
        if (!/^[a-z-]+$/.test(route)) return next()

        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (payload) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(payload))
        }

        try {
          const module = await server.ssrLoadModule(`/api/${route}.js`)
          try {
            req.body = req.method === 'POST' ? await readJsonBody(req) : {}
          } catch {
            return res.status(400).json({ error: 'Request body must be valid JSON.' })
          }
          await module.default(req, res)
        } catch (error) {
          if (String(error?.message).includes('Failed to load url')) {
            return next()
          }
          console.error('[local api]', error)
          res.status(500).json({ error: 'Local API error. Check the terminal.' })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    localApi(loadEnv(mode, process.cwd(), '')),
  ],
}))
