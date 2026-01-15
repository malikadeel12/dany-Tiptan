import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'college-navy': '#13294B',
        'action-green': '#69BE28',
        'wolf-gray': '#D1D7DB',
        'charcoal': '#13294B',
        'luxury': {
          'gold': '#13294B',
          'emerald': '#13294B',
          'charcoal': '#13294B',
          'soft-gray': '#D1D7DB',
          'beige': '#D1D7DB',
          'dark-charcoal': '#13294B',
        }
      },
      fontFamily: {
        'primary': ['Ruber', 'serif'],
        'secondary': ['NeueHaasDisplay', 'sans-serif'],
        'serif': ['Ruber', 'serif'],
        'sans': ['NeueHaasDisplay', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      }
    },
  },
  plugins: [],
}
export default config

