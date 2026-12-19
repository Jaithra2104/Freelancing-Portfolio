/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0a0a0c',
          secondary: '#111115',
          card: '#141418',
          elevated: '#1a1a20',
          glass: 'rgba(20, 20, 24, 0.8)',
        },
        accent: {
          DEFAULT: '#6366f1',
          light: '#818cf8',
          hover: '#4f46e5',
          soft: '#a5b4fc',
          muted: 'rgba(99, 102, 241, 0.12)',
          glow: 'rgba(99, 102, 241, 0.22)',
        },
        surface: {
          DEFAULT: '#141418',
          hover: '#1a1a20',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(99, 102, 241, 0.4)',
        },
        text: {
          primary: '#f4f4f5',
          secondary: '#a1a1aa',
          muted: '#71717a',
          accent: '#818cf8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'card-gradient': 'linear-gradient(135deg, rgba(24,24,29,0.95) 0%, rgba(17,17,21,0.9) 100%)',
        'accent-gradient': 'linear-gradient(135deg, #6366f1 0%, #818cf8 55%, #a5b4fc 100%)',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.03)',
        'card-hover': '0 14px 32px -8px rgba(0,0,0,0.55), 0 0 0 1px rgba(99,102,241,0.2)',
        'capsule': '0 8px 30px -6px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
        'glow': '0 0 24px rgba(99, 102, 241, 0.22)',
        'glow-lg': '0 0 40px rgba(99, 102, 241, 0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.45)',
        'inner-soft': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'slide-up': 'slideUp 0.4s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionDuration: {
        400: '400ms',
      },
    },
  },
  plugins: [],
}
