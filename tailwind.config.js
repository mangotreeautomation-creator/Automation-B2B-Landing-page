/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          cream: '#EDEBE4',
          creamLight: '#F7F5EF',
          creamDark: '#E2DECF',
          pine: '#244537',
          pineDark: '#1A3328',
          pineLight: '#325C4B',
          pineCard: '#1E3A2F',
          gold: '#E9AD29',
          goldHover: '#F2B835',
          goldDark: '#C9911C',
          charcoal: '#242324',
          charcoalDark: '#1A191A',
          mint: '#D1E7DD',
          mintText: '#1B4734',
          darkText: '#1A1918',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['DM Sans', 'Inter', '-apple-system', 'sans-serif'],
        heading: ['DM Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee-reverse 35s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
    },
  },
  plugins: [],
};
