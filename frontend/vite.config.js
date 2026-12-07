import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const backendProxy = {
  target: 'http://127.0.0.1:8001',
  changeOrigin: true,
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    allowedHosts: true,
    proxy: {
      '/api': { ...backendProxy },
      '/auth': { ...backendProxy },
      '/resumes': { ...backendProxy },
      '^/profile/.+': { ...backendProxy },
      '^/knowledge-base/.+': { ...backendProxy },
      '/matching': { ...backendProxy },
      '^/skill-gap/.+': { ...backendProxy },
      '/customization': { ...backendProxy },
      '^/interview-prep/.+': { ...backendProxy },
      '/dashboard': {
        ...backendProxy,
        bypass(req) {
          const pathname = (req.url || '').split('?')[0]
          if (
            req.method === 'GET' &&
            /^\/dashboard\/?$/.test(pathname) &&
            req.headers.accept?.includes('text/html')
          ) {
            return '/index.html'
          }
        },
      },
      '^/cv/.+': { ...backendProxy },
      '/health': { ...backendProxy },
      '/docs': { ...backendProxy },
      '/openapi.json': { ...backendProxy },
    },
  },
})
