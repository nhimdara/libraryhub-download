import os from 'node:os'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function getLanAddresses() {
  const nets = os.networkInterfaces()
  const results = []
  for (const [name, addrs] of Object.entries(nets)) {
    for (const addr of addrs || []) {
      if (addr.family === 'IPv4' && !addr.internal) {
        results.push({ name, address: addr.address })
      }
    }
  }
  return results
}

function localApkPlugin() {
  const middleware = (req, res, next) => {
    const pathname = (req.url || '').split('?')[0]

    if (pathname === '/__lan-info') {
      res.setHeader('Content-Type', 'application/json')
      res.setHeader('Cache-Control', 'no-store')
      res.end(JSON.stringify({ addresses: getLanAddresses() }))
      return
    }

    if (pathname.endsWith('.apk')) {
      const filename = pathname.split('/').pop() || 'LibraryHub-v1.0.0.apk'
      res.setHeader('Content-Type', 'application/vnd.android.package-archive')
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
      res.setHeader('X-Content-Type-Options', 'nosniff')
      res.setHeader('Cache-Control', 'public, max-age=86400')
    }
    next()
  }

  return {
    name: 'local-apk-and-lan-info',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  server: {
    host: true,
  },
  preview: {
    host: true,
  },
  plugins: [react(), tailwindcss(), localApkPlugin()],
})
