/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FAF9F6',
          100: '#F4F1EA',
          200: '#EAE5DB',
          300: '#DDD6C9',
        },
        ink: {
          primary: '#1C1C1C',
          secondary: '#5E5B55',
          muted: '#8A867E',
        },
        charcoal: {
          800: '#262624',
          900: '#1A1A19',
          950: '#121211',
        },
      },
      boxShadow: {
        card: '0 2px 12px rgba(28, 28, 28, 0.04)',
        'card-hover': '0 8px 24px rgba(28, 28, 28, 0.08)',
      },
    },
  },
  plugins: [],
};