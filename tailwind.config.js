/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        // Main Colour - Dark Teal/Forest Green
        main: {
          DEFAULT: '#0A3124',
          50: '#E6F0ED',
          100: '#CCE1DB',
          200: '#99C3B7',
          300: '#66A593',
          400: '#33876F',
          500: '#0A3124',
          600: '#08271D',
          700: '#061D16',
          800: '#04140E',
          900: '#020A07',
        },
        // Graph Colours - Blue
        graph: {
          DEFAULT: '#176BA0',
          50: '#E6F2F8',
          100: '#CCE5F1',
          200: '#99CBE3',
          300: '#66B1D5',
          400: '#3397C7',
          500: '#176BA0',
          600: '#125680',
          700: '#0E4060',
          800: '#092B40',
          900: '#051520',
        },
        // Monochrome Shades
        mono: {
          DEFAULT: '#000000',
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#808080',
          600: '#666666',
          700: '#4D4D4D',
          800: '#333333',
          900: '#1A1A1A',
          950: '#000000',
        },
        // Indication Shades - Red (Error)
        error: {
          DEFAULT: '#DC2626',
          light: '#FEE2E2',
          dark: '#991B1B',
        },
        // Indication Shades - Green (Success)
        success: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
          dark: '#15803D',
        },
      },
      typography: {
        h1: {
          fontSize: '3rem',
          fontWeight: '700',
          lineHeight: '1.2',
          letterSpacing: '-0.02em',
        },
        h2: {
          fontSize: '2.25rem',
          fontWeight: '700',
          lineHeight: '1.3',
          letterSpacing: '-0.01em',
        },
        'h3-large': {
          fontSize: '1.875rem',
          fontWeight: '700',
          lineHeight: '1.4',
        },
        body: {
          fontSize: '1rem',
          fontWeight: '400',
          lineHeight: '1.6',
        },
        caption: {
          fontSize: '0.875rem',
          fontWeight: '400',
          lineHeight: '1.5',
        },
      },
    },
  },
  plugins: [],
}
