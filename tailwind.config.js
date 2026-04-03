/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00d9ff',
        sidebar: '#1a1a2e',
        sidebarHover: '#252542',
      }
    },
  },
  plugins: [],
}
