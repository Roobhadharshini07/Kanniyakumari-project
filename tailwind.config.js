/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.04)',
        '2xs': '0 1px 1px 0 rgb(0 0 0 / 0.03)',
      },
      spacing: {
        4.5: '1.125rem',
        68: '17rem',
      },
    },
  },
  plugins: [],
};
