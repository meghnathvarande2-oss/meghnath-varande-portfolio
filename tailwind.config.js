/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        oat: {
          light: '#faf6f0',
          DEFAULT: '#f0e6da',
          dark: '#ddd0bf',
          deep: '#c9b49a',
        },
        olive: {
          light: '#6a8c1a',
          mid: '#557210',
          DEFAULT: '#415b06',
          dark: '#293803',
        },
      },
    },
  },
  plugins: [],
};
