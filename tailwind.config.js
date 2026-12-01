/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bathala: {
          ink: '#07110f',
          forest: '#0b211b',
          'forest-light': '#163a2e',
          teal: '#6eb6a6',
          'teal-bright': '#b1ead3',
          lavender: '#c8b5d8',
          sky: '#89c9e8',
          mint: '#a8e6cf',
          ivory: '#f2eee3',
          muted: '#9eaa9e',
        },
      },
      fontFamily: {
        display: ['Cabinet Grotesk', 'Inter', 'sans-serif'],
        heading: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontWeight: {
        700: '700',
        800: '800',
        900: '900',
      },
      animation: {
        'firefly': 'twinkle 3s infinite alternate, drift 8s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fadeIn': 'fadeIn 0.6s ease-out forwards',
        'slideUp': 'slideUp 0.6s ease-out forwards',
        'spin': 'spin 25s linear infinite',
      },
      keyframes: {
        twinkle: {
          'from': { opacity: '0.15', transform: 'scale(0.6)' },
          'to': { opacity: '1', transform: 'scale(1.2)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(-8px) translateX(5px)' },
          '50%': { transform: 'translateY(-4px) translateX(-3px)' },
          '75%': { transform: 'translateY(-10px) translateX(2px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px rgba(232, 199, 120, 0.5)' },
          '100%': { textShadow: '0 0 20px rgba(232, 199, 120, 0.8), 0 0 30px rgba(232, 199, 120, 0.6)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        spin: {
          'to': { rotate: '360deg' },
        },
      },
    },
  },
  plugins: [],
}
