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
          cream: '#EDEBE4',        // Warm Linen / Oatmeal canvas
          creamLight: '#F7F5EF',   // Off-white soft panel
          creamDark: '#E2DECF',    // Muted linen border
          pine: '#244537',         // British Racing Forest Pine
          pineDark: '#1A3328',     // Deep Hunter Pine
          pineLight: '#325C4B',    // Muted Sage Pine
          pineCard: '#1E3A2F',     // Card Forest Green
          gold: '#E9AD29',         // Warm Golden Ochre
          goldHover: '#F2B835',    // Luminous Honey
          goldDark: '#C9911C',     // Deep Amber
          charcoal: '#242324',     // Dark slate
          charcoalDark: '#1A191A', // Jet Black
          mint: '#D1E7DD',         // Mint pill
          mintText: '#1B4734',     // Dark text on mint
          darkText: '#1A1918',     // Rich dark text
        }
      },
      fontFamily: {
        sans: ['Geist', 'Satoshi', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Satoshi', 'Geist', '-apple-system', 'sans-serif'],
        heading: ['Satoshi', 'Geist', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee-reverse 35s linear infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.8s linear infinite',
        'bounce-subtle': 'bounceSubtle 3s ease-in-out infinite',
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
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 15px rgba(233, 173, 41, 0.35), 0 0 30px rgba(233, 173, 41, 0.15)',
          },
          '50%': {
            boxShadow: '0 0 28px rgba(233, 173, 41, 0.6), 0 0 50px rgba(233, 173, 41, 0.25)',
          },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
