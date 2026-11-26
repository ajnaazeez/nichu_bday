/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff5f6',
          100: '#fde9ec',
          200: '#fbd4db',
          300: '#f6b2bf',
          400: '#ef849b',
          500: '#e3597b',
          600: '#d13861',
          700: '#b0264d',
          800: '#922242',
          900: '#7c203b',
        },
        cream: {
          50: '#fffdf9',
          100: '#fffaf2',
          200: '#fcf3e3',
          300: '#f8e9cd',
          400: '#f2d8b0',
        },
        burgundy: {
          500: '#a3334d',
          600: '#8c243c',
          700: '#751a2f',
          800: '#5e1526',
          900: '#4a111e',
        },
        romantic: {
          rose: '#c44569',
          gold: '#c5a059',
          ink: '#2d1c23',
          card: '#fffefe',
          sand: '#f7eee4',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        hand: ['"Caveat"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        pulseSlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
        wiggle: 'wiggle 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
