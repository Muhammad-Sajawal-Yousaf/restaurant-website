/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#FFD700',
        black: {
          DEFAULT: '#000000',
          900: '#0a0a0a',
          800: '#1a1a1a',
        }
      },
      boxShadow: {
        'gold': '0 0 20px rgba(255, 215, 0, 0.3)',
      }
    },
  },
  plugins: [],
}