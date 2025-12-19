/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E',
          dark: '#134E4A',
          light: '#14B8A6',
        },
        accent: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
          dark: '#D97706',
        },
        background: {
          DEFAULT: '#FAFAF9',
          secondary: '#F5F5F4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'beat-pulse': 'beatPulse 0.6s ease-in-out',
        'pop-in': 'popIn 0.3s ease-out',
        'glow': 'glow 0.4s ease-in-out',
      },
      keyframes: {
        beatPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        popIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(15, 118, 110, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(15, 118, 110, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
