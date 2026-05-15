import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        navy: '#0a1628',
        'navy-mid': '#0f2040',
        blue: {
          brand: '#1a56db',
        },
        gold: '#f5a623',
      },
      borderWidth: {
        '8': '8px',
      },
      opacity: {
        '8': '0.08',
        '6': '0.06',
      },
    },
  },
  plugins: [],
};

export default config;
