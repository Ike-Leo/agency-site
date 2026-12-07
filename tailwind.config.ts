import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Barlow', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        accent: '#C8FF3D',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        'aurora-slow': 'auroraDrift 20s ease-in-out infinite alternate',
        'aurora-slower': 'auroraDriftReverse 26s ease-in-out infinite alternate',
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
      keyframes: {
        auroraDrift: {
          '0%': { transform: 'translate3d(-4%, -3%, 0) scale(1)' },
          '50%': { transform: 'translate3d(4%, 3%, 0) scale(1.08)' },
          '100%': { transform: 'translate3d(-2%, 5%, 0) scale(0.98)' },
        },
        auroraDriftReverse: {
          '0%': { transform: 'translate3d(4%, 2%, 0) scale(1.04)' },
          '50%': { transform: 'translate3d(-5%, -4%, 0) scale(0.96)' },
          '100%': { transform: 'translate3d(3%, -2%, 0) scale(1.06)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
