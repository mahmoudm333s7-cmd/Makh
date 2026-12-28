import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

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

// Detect whether the CV PDF is present in public/cv so the hero CTA never 404s.
const hasCv = fs.existsSync(path.join(__dirname, 'public', 'cv', 'Mahmoud_KhalafAllah_CV.pdf'))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
    __HAS_CV__: JSON.stringify(hasCv),
  },
  ssr: {
    noExternal: ['react-helmet-async', 'lucide-react', 'framer-motion'],
  },
})
