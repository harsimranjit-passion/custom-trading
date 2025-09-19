/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'trading-green': '#00d4aa',
        'trading-red': '#ff6b6b',
        'trading-bg': '#0a0a0a',
        'trading-panel': '#1a1a1a',
        'trading-border': '#2a2a2a',
      },
    },
  },
  plugins: [],
}
