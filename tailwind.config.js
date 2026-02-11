/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',
          emerald: '#059669',
          accent: '#1d4ed8',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2, 6, 23, 0.25)',
      },
    },
  },
  plugins: [],
};
