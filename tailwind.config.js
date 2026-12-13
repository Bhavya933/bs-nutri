/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          darkest: '#00332c',
          dark: '#00483e',
          DEFAULT: '#00584b', // Anveshan Signature Deep Forest Green
          light: '#007564',
          emerald: '#0d9488',
          surface: '#eef7f5',
          cream: '#faf7ee', // Anveshan Warm Cream/Sand
          creamDark: '#f2ede0',
          sand: '#fffbe8'
        },
        gold: {
          dark: '#9a6700',
          DEFAULT: '#d4a017',
          light: '#f5d061',
          warm: '#e6a119',
          glow: 'rgba(212, 160, 23, 0.2)',
          surface: '#fffbe8'
        },
        amberGold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 35px -5px rgba(212, 160, 23, 0.35)',
        'glow-emerald': '0 0 35px -5px rgba(3, 82, 43, 0.25)',
        'card-lux': '0 20px 40px -15px rgba(3, 50, 27, 0.08)',
        'card-hover': '0 30px 60px -15px rgba(3, 50, 27, 0.16)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
