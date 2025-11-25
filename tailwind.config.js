/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Semantic color system
      colors: {
        primary: {
          50: '#fff8e6',
          100: '#ffe7ba',
          200: '#ffd38a',
          300: '#ffc058',
          400: '#ffae2b',
          500: '#f59e0b', // Brand amber
          600: '#d98306',
          700: '#b36405',
          800: '#8c4904',
          900: '#5c2c02',
          950: '#341702',
        },
        secondary: {
          50: '#f8fafc',
          100: '#e2e8f0',
          200: '#cbd5f5',
          300: '#a5b4d7',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#1e293b',
          800: '#0f172a',
          900: '#0b1020',
          950: '#060812',
        },
        accent: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        'background-light': '#F8FAFC',
        'background-dark': '#0F172A',
        'surface-light': '#FFFFFF',
        'surface-dark': '#1E293B',
        'text-light': '#0F172A',
        'text-dark': '#E2E8F0',
        'subtext-light': '#475569',
        'subtext-dark': '#94A3B8',
        'border-light': '#E2E8F0',
        'border-dark': '#334155',
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      },
      // Custom spacing for consistent section padding
      spacing: {
        'section': '4rem', // 64px - py-16
        'container-sm': '3rem', // 48px - py-12
      },
      // Custom transition durations
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      // Custom shadows for consistent card styling
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}

