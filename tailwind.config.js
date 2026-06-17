/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F17',
        text: '#E2E8F0',
        card: '#151D2A',
        primary: '#3B82F6',
        'primary-hover': '#2563EB',
      },
    },
  },
  plugins: [],
}
