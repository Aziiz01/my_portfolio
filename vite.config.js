import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const fromRoot = (path) => fileURLToPath(new URL(path, import.meta.url))

// Static hosts serve /projects/<slug> from projects/<slug>/index.html. The dev and preview servers
// fall back to the home page for that bare path, so mirror the host behaviour for local work.
const rewriteProjectPages = (req, _res, next) => {
  const [path, query] = (req.url ?? '').split('?')
  if (/^\/projects\/[\w-]+$/.test(path)) {
    req.url = `${path}/${query ? `?${query}` : ''}`
  }
  next()
}

// Block bodies on purpose: a hook that returns a function is treated by Vite as a "post" hook and
// called with no arguments, so do not return the value of `middlewares.use(...)`.
const projectPagesRewrite = () => ({
  name: 'project-pages-rewrite',
  configureServer(server) {
    server.middlewares.use(rewriteProjectPages)
  },
  configurePreviewServer(server) {
    server.middlewares.use(rewriteProjectPages)
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), projectPagesRewrite()],
  build: {
    rollupOptions: {
      // Home page + one static HTML page per project case study.
      input: {
        main: fromRoot('./index.html'),
        realtimeAssistant: fromRoot('./projects/realtime-assistant/index.html'),
      },
    },
  },
})
