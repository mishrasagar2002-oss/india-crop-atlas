/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // --- Design tokens: "Field Ledger" palette -----------------------
        // A botanical-ledger identity built for a crop atlas: deep paddy
        // green + turmeric gold + baked-soil terracotta, on a husk paper
        // ground. Deliberately not the cream+serif or near-black+neon
        // defaults — greens and grain tones come from the subject itself.
        paddy: {
          DEFAULT: '#1B4332',
          50: '#E8F0EA',
          100: '#C7DCCC',
          200: '#96BC9F',
          300: '#5F9470',
          400: '#3A6F4B',
          500: '#1B4332',
          600: '#153529',
          700: '#102820',
          800: '#0B1C16',
          900: '#08120F'
        },
        turmeric: {
          DEFAULT: '#E3A72B',
          50: '#FBF2DD',
          100: '#F6E2B0',
          200: '#EFCB78',
          300: '#E3A72B',
          400: '#C88E1C',
          500: '#A67316',
          600: '#7C5610'
        },
        soil: {
          DEFAULT: '#B5622B',
          50: '#F5E4D6',
          100: '#E6BE9E',
          200: '#D4936A',
          300: '#B5622B',
          400: '#8F4B20',
          500: '#6C3818'
        },
        husk: {
          DEFAULT: '#F3EFE3',
          100: '#FBF9F3',
          200: '#F3EFE3',
          300: '#E7E0CC',
          400: '#D8CDAC'
        },
        monsoon: {
          DEFAULT: '#3A7B7D',
          100: '#DCEEEE',
          300: '#7FB4B5',
          500: '#3A7B7D',
          700: '#255153'
        },
        ink: {
          DEFAULT: '#1C2321',
          light: '#3B453F'
        },
        nightsoil: {
          DEFAULT: '#0F1512',
          card: '#161F1A',
          border: '#26332B'
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      borderRadius: {
        card: '1.25rem'
      },
      boxShadow: {
        card: '0 8px 30px -8px rgba(15, 21, 18, 0.25)',
        stamp: 'inset 0 0 0 1.5px currentColor'
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(24px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 }
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        'pop-in': {
          '0%': { transform: 'scale(0.96)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 }
        }
      },
      animation: {
        'slide-in': 'slide-in 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-in': 'fade-in 0.25s ease-out',
        'pop-in': 'pop-in 0.2s cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
