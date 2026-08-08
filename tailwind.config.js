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
        "primary": "#005131",
        "primary-dark": "#003b23",
        "primary-light": "#0b6b43",
        "primary-fixed-dim": "#84d8a7",
        "primary-container": "#0b6b43",
        "on-primary-container": "#94e9b6",
        "secondary": "#006d3d",
        "secondary-container": "#97f3b5",
        "on-secondary-container": "#047240",
        "accent": "#FF8A00",
        "accent-hover": "#E67C00",
        "tertiary": "#6d3800",
        "background": "#f8f9ff",
        "surface": "#ffffff",
        "surface-dim": "#cedbf0",
        "surface-bright": "#f8f9ff",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#eff4ff",
        "surface-container": "#e6eeff",
        "surface-container-high": "#dde9ff",
        "surface-container-highest": "#d7e3f9",
        "on-surface": "#101c2c",
        "on-surface-variant": "#3f4942",
        "outline": "#6f7a71",
        "outline-variant": "#bec9bf",
        "error": "#ba1a1a",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '24px',
        'badge': '12px',
      },
      boxShadow: {
        'glass': '0 20px 40px -4px rgba(11, 107, 67, 0.06), 0 8px 12px -4px rgba(0, 0, 0, 0.04)',
        'glow': '0 8px 24px rgba(255, 138, 0, 0.3)',
        'lift': '0 12px 30px rgba(0, 81, 49, 0.15)',
      },
      spacing: {
        'section': '120px',
        'gutter': '24px',
        'desktop-margin': '64px',
        'mobile-margin': '24px',
      }
    },
  },
  plugins: [],
}
