/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/i18n/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',    // 16px
        sm: '1.5rem',       // 24px
        lg: '2rem',         // 32px
        xl: '2.5rem',       // 40px
        '2xl': '3rem',      // 48px
      },
    },
    fontFamily: {
      sans: [
        'var(--font-inter)',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'Roboto',
        'sans-serif',
      ],
      serif: ['var(--font-instrument-serif)', 'Georgia', 'Cambria', 'serif'],
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0b',
          muted: '#141416',
        },
        ivory: {
          DEFAULT: '#f5f0e8',
        },
        mineral: {
          DEFAULT: '#9a9ea8',
          dark: '#5c616b',
        },
        accent: {
          DEFAULT: '#2f6fed',
          light: '#4a84f5',
          dark: '#1f57c4',
        },
        brand: {
          DEFAULT: '#2f6fed',
          light: '#4a84f5',
          dark: '#1f57c4',
        },
        'neon-blue': '#00C2FF',
        'neon-purple': '#BD00FF',
        'neon-green': '#10B981',
        'neon-pink': '#EC4899',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scroll-infinite': 'scroll-infinite 30s linear infinite',
        /** Solo móvil (clases max-md:) — entrada suave sin saturar desktop */
        'soft-rise': 'softRise 0.55s ease-out both',
        'mobile-nav-in': 'mobileNavIn 0.4s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        softRise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        mobileNavIn: {
          '0%': { opacity: '0', transform: 'translateX(8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #00D4FF' },
          '100%': { boxShadow: '0 0 20px #00D4FF, 0 0 30px #00D4FF' },
        },
        'scroll-infinite': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}