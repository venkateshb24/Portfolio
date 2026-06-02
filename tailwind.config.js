/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0A0A0B',
          900: '#111111',
          850: '#161618',
          800: '#1D1D21',
        },
        accent: '#ffffff',
      },
      boxShadow: {
        glow: '0 0 48px rgba(255, 255, 255, 0.10)',
      },
    },
  },
}
