import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const productionCspPlugin = {
  name: 'inject-production-csp',
  apply: 'build',
  transformIndexHtml(html) {
    return html.replace(
      '<head>',
      `<head>\n    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';" />`
    )
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), productionCspPlugin],
  server: {
    allowedHosts: ['.trycloudflare.com'],
  },
  build: {
    sourcemap: false,
  },
})
