/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101D35',
          50: '#EEF2F9',
          100: '#D4DFEE',
          200: '#AABFDE',
          600: '#1D335B',
          700: '#162849',
          800: '#101D35',
          900: '#0A1324',
          950: '#060C18',
        },
        electric: {
          DEFAULT: '#2196F3',
          light: '#42A5F5',
          dark: '#1976D2',
          glow: '#64B5F6',
        },
        cyanbrand: {
          DEFAULT: '#38BDF8',
          light: '#7DD3FC',
          dark: '#0284C7',
        },
        surface: {
          DEFAULT: '#F3F6FA',
          card: '#FFFFFF',
          muted: '#E8EEF6',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(16, 29, 53, 0.06), 0 2px 6px -1px rgba(16, 29, 53, 0.04)',
        'card-hover': '0 12px 28px -4px rgba(16, 29, 53, 0.12), 0 4px 10px -2px rgba(33, 150, 243, 0.08)',
        glow: '0 0 25px rgba(56, 189, 248, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out',
        'slide-up': 'slideUp 0.45s ease-out',
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
