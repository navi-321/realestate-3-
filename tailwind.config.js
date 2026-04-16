/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/styles/**/*.css',
  ],
  theme: {
    extend: {
      colors: {
        canvas:     '#fafaf9',
        stone: {
          DEFAULT: '#e7e5e4',
          dark:    '#d6d3d1',
        },
        navy: {
          DEFAULT: '#1e293b',
          dark:    '#0f172a',
          light:   '#334155',
        },
        coral: {
          DEFAULT: '#ea580c',
          dark:    '#c2410c',
          light:   '#fb923c',
        },
        card:       '#f5f5f4',
        ink: {
          DEFAULT: '#0c0a09',
          light:   '#44403c',
        },
        muted: {
          DEFAULT: '#78716c',
          light:   '#a8a29e',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};