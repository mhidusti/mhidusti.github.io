/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Inter', 'sans-serif'],
      },
      colors: {
        ink: '#050507',
        brand: { red: '#ff2a3d', violet: '#8a3dff' },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-50%,0,0)' },
        },
        'scroll-line': {
          '0%': { transform: 'translate3d(0,-120%,0)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translate3d(0,220%,0)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
        'scroll-line': 'scroll-line 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      },
    },
  },
  plugins: [],
};
