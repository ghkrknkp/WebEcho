/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: 'var(--color-bg-main)',
          800: 'var(--color-bg-section)',
          700: 'var(--color-bg-card)',
          600: 'var(--color-bg-card-hover)',
          500: 'var(--color-border)',
        },
        brand: {
          blue: 'var(--color-primary)',
          cyan: 'var(--color-secondary)',
          purple: 'var(--color-accent)',
          sky: 'var(--color-primary)',
          pink: 'var(--color-secondary)',
          indigo: 'var(--color-accent)',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(17,24,39,0.7) 0%, rgba(11,17,32,0.8) 100%)',
        'border-gradient': 'linear-gradient(135deg, rgba(51,65,85,0.4) 0%, rgba(51,65,85,0.1) 100%)',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
