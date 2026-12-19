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
          primary: '#f8fafc',
          secondary: '#f1f5f9',
          card: '#ffffff',
          elevated: '#eef2f7',
          glass: 'rgba(255, 255, 255, 0.85)',
        },
        accent: {
          DEFAULT: '#2563eb',
          light: '#3b82f6',
          hover: '#1d4ed8',
          soft: '#4f46e5',
          muted: 'rgba(37, 99, 235, 0.08)',
          glow: 'rgba(37, 99, 235, 0.16)',
        },
        surface: {
          DEFAULT: '#f1f5f9',
          hover: '#ffffff',
          border: 'rgba(15, 23, 42, 0.08)',
          borderHover: 'rgba(37, 99, 235, 0.35)',
        },
        text: {
          primary: '#0f172a',
          secondary: '#475569',
          muted: '#64748b',
          accent: '#2563eb',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(241,245,249,0.85) 100%)',
        'accent-gradient': 'linear-gradient(135deg, #2563eb 0%, #3b82f6 52%, #4f46e5 100%)',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(15,23,42,0.04), 0 4px 16px -4px rgba(15,23,42,0.05)',
        'card-hover': '0 16px 32px -8px rgba(15,23,42,0.10), 0 4px 10px -4px rgba(37,99,235,0.08)',
        'capsule': '0 8px 30px -6px rgba(15,23,42,0.10), 0 2px 6px -1px rgba(15,23,42,0.04)',
        'glow': '0 4px 20px rgba(37, 99, 235, 0.22)',
        'glow-lg': '0 8px 32px rgba(37, 99, 235, 0.28)',
        'glass': '0 8px 30px rgba(15,23,42,0.06)',
        'inner-soft': 'inset 0 1px 0 rgba(255,255,255,0.9)',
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
