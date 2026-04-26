/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        deepPurple: '#2a1248',
        pastelPink: '#f6b9d9',
        lilac: '#b58cff',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(29, 10, 57, 0.25)',
      },
      animation: {
        blob: 'blob 10s ease-in-out infinite',
        floaty: 'floaty 5s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -40px) scale(1.07)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.93)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

