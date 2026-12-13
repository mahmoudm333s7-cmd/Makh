import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build date, pinned to the owner's timezone so the "last updated" line
// reflects the day of the deploy rather than the build machine's UTC date.
const buildDate = (() => {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Africa/Cairo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
})()

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  ssr: {
    noExternal: ['react-helmet-async', 'lucide-react', 'framer-motion'],
  },
})
