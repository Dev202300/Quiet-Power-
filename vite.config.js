import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Content Security Policy for the production bundle.
// - script-src 'self': the built app has no inline scripts, only same-origin modules
// - style-src allows inline styles (used by Framer Motion / React style props) + Google Fonts CSS
// - img-src allows self, data: URIs and the testimonial portrait CDN
// - frame-ancestors / X-Frame-Options cannot be set via <meta>; configure them on the hosting server
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://randomuser.me",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join('; ')

// Injects the CSP <meta> only into the production build — the dev server needs
// inline scripts for React Fast Refresh, so a meta CSP would break HMR.
function cspPlugin() {
  return {
    name: 'html-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
      )
    },
  }
}

// Security headers for the local dev/preview servers (mirror these on the production host)
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cspPlugin()],
  build: {
    // Never ship source maps to production — they expose the original source
    sourcemap: false,
  },
  server: {
    headers: securityHeaders,
    watch: {
      // Polling avoids EBUSY crashes on cloud-synced folders (e.g. OneDrive Desktop)
      usePolling: true,
      interval: 300,
    },
  },
  preview: {
    headers: securityHeaders,
  },
})
