/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        duo: {
          bg: '#131F24',
          card: '#1B2A32',
          'card-hover': '#22343E',
          border: '#37464F',
          'light-border': '#E5E5E5',
          'light-hover': '#F7F7F7',
          ink: '#3C3C3C',
          'ink-muted': '#777777',
          snow: '#F1F7FB',
          'snow-muted': '#8FA6B2',
          green: { DEFAULT: '#58CC02', dark: '#46A302', light: '#89E219' },
          blue: { DEFAULT: '#1CB0F6', dark: '#1899D6' },
          purple: { DEFAULT: '#CE82FF', dark: '#A568CC' },
          orange: { DEFAULT: '#FF9600', dark: '#E58700' },
          yellow: { DEFAULT: '#FFC800', dark: '#E5B400' },
          red: { DEFAULT: '#FF4B4B', dark: '#EA2B2B' },
        },
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 3px 0 rgba(0, 0, 0, 0.02)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
