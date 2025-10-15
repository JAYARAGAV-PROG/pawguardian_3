/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx,mdx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './styles/**/*.css'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
          400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
          800: '#1e40af', 900: '#1e3a8a'
        }
      },
      backgroundImage: {
        radial:
          'radial-gradient(circle at 20% 10%, rgba(99,102,241,.3), transparent 40%), ' +
          'radial-gradient(circle at 80% 30%, rgba(16,185,129,.3), transparent 45%), ' +
          'radial-gradient(circle at 30% 70%, rgba(244,63,94,.25), transparent 40%)'
      }
    }
  },
  plugins: []
}
