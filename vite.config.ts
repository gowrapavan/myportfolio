import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Dev only: serves POST /api/chat from netlify/functions/chat.mts, so `npm run dev` is enough
 * to test the chatbot locally (no netlify-cli needed). Production still uses the real Netlify Function.
 */
function localChatFunction(): Plugin {
  return {
    name: 'local-chat-function',
    apply: 'serve',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), '')) // read .env server-side only
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const headers = new Headers()
          for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v)
          const hasBody = req.method !== 'GET' && req.method !== 'HEAD'
          const request = new Request(`http://${req.headers.host}/api/chat`, {
            method: req.method,
            headers,
            body: hasBody ? Buffer.concat(chunks) : undefined,
          })
          const mod = await server.ssrLoadModule('/netlify/functions/chat.mts')
          const response: Response = await mod.default(request, { ip: req.socket.remoteAddress ?? 'local' })
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (err) {
          console.error('local /api/chat error:', err)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'dev_function_error' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localChatFunction()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // three.js is only used by the lazy 404 page: no manual chunk, so it never loads on the home page.
            if (/react-markdown|remark|rehype|micromark|mdast|hast|unified|unist|vfile/.test(id)) return 'markdown'
          }
        },
      },
    },
  },
})
