import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        alabaster: '#F8F9F7',
        ledger: '#FFFFFF',
        teak: {
          950: '#0B1614',
          900: '#112A26',
          800: '#193B35',
          700: '#24524A',
        },
        brass: {
          600: '#8F6800',
          500: '#A67C00',
          400: '#C59B27',
          300: '#E2B74B',
          100: '#FAF3DC',
        },
        ink: {
          900: '#161D1B',
          600: '#4B5754',
          400: '#788480',
        },
        hairline: '#E2E6E2',
      },
    },
  },
  plugins: [],
};

export default config;
