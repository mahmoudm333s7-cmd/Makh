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
        background: '#0b0d14',
        surface: '#171827',
        accent: {
          primary: '#8b5cf6',
          secondary: '#f59e0b',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        body: ['Inter', '"IBM Plex Sans Arabic"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Sans Arabic"', 'monospace'],
      },
      boxShadow: {
        'teal-glow': '0 0 24px rgba(139, 92, 246, 0.24)',
        'sky-glow': '0 0 24px rgba(245, 158, 11, 0.18)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
