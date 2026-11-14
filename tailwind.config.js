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
          primary: '#fdfcf7',
          secondary: '#f7f5ee',
          card: '#ffffff',
          elevated: '#f3f0e6',
          glass: 'rgba(255, 255, 255, 0.85)',
        },
        accent: {
          DEFAULT: '#c2410c',
          light: '#ea580c',
          hover: '#9a3412',
          amber: '#d97706',
          muted: 'rgba(194, 65, 12, 0.08)',
          glow: 'rgba(194, 65, 12, 0.15)',
        },
        surface: {
          DEFAULT: '#f7f5ee',
          hover: '#ffffff',
          border: 'rgba(41, 37, 36, 0.08)',
          borderHover: 'rgba(194, 65, 12, 0.3)',
        },
        text: {
          primary: '#1c1917',
          secondary: '#57534e',
          muted: '#a8a29e',
          accent: '#c2410c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(247,245,238,0.7) 100%)',
        'accent-gradient': 'linear-gradient(135deg, #c2410c 0%, #ea580c 50%, #d97706 100%)',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
        'card-hover': '0 10px 25px -5px rgba(28,25,23,0.08), 0 8px 10px -6px rgba(28,25,23,0.04)',
        'capsule': '0 4px 20px -2px rgba(28,25,23,0.06), 0 2px 6px -1px rgba(28,25,23,0.04)',
        'glow': '0 0 20px rgba(194, 65, 12, 0.12)',
        'glow-lg': '0 0 35px rgba(194, 65, 12, 0.18)',
        'glass': '0 8px 30px rgba(28,25,23,0.04)',
        'inner-soft': 'inset 0 1px 0 rgba(255,255,255,0.7)',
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
