/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0b1120',
        surface: '#111827',
        accent: {
          primary: '#14b8a6',
          secondary: '#38bdf8',
        },
        neon: {
          blue: '#38bdf8',
          green: '#14b8a6',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        body: ['Inter', '"IBM Plex Sans Arabic"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Sans Arabic"', 'monospace'],
      },
      boxShadow: {
        'teal-glow': '0 0 18px rgba(20, 184, 166, 0.28)',
        'sky-glow': '0 0 18px rgba(56, 189, 248, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
