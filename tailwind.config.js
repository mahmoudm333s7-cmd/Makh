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
        background: '#090D18',
        surface: '#111A2D',
        accent: {
          primary: '#527BFF',
          secondary: '#FF5964',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', '"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        body: ['Inter', '"IBM Plex Sans Arabic"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Sans Arabic"', 'monospace'],
      },
      boxShadow: {
        'teal-glow': '0 0 28px rgba(82, 123, 255, 0.22)',
        'sky-glow': '0 0 28px rgba(255, 89, 100, 0.16)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
