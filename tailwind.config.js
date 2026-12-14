/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#15947f',
          dark: '#107563',
          light: '#e8f7f3',
        },
        surface: '#ffffff',
        canvas: '#f6f8fa',
        ink: {
          DEFAULT: '#172033',
          soft: '#667085',
        },
        darkbtn: '#344054',
      },
      fontFamily: {
        sans: ['Cairo', 'Arial', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px rgba(16, 24, 40, 0.07)',
      },
    },
  },
  plugins: [],
};
