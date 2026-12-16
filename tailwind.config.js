/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Moss / leaf green — the main brand colour
        primary: {
          DEFAULT: '#3F7D4E',
          50: '#EEF6F0',
          100: '#D6EBDC',
          200: '#AED6B9',
          300: '#7FBB90',
          400: '#4F9464',
          500: '#3F7D4E',
          600: '#326541',
          700: '#2A5136',
          800: '#23412D',
          900: '#1D3526',
        },
        // Honey / warm fur — the friendly accent
        secondary: {
          DEFAULT: '#E39B3B',
          50: '#FFF8EB',
          100: '#FDECC8',
          200: '#FAD68D',
          300: '#F3BD5C',
          400: '#E39B3B',
          500: '#C97F24',
          600: '#A8641B',
          700: '#864C1A',
          800: '#6E3E1A',
          900: '#5B3419',
        },
        // Tailwind's stock accents, retuned to earthy tones so every page matches
        emerald: { 300: '#9FCBA9', 400: '#5FA172', 500: '#3F7D4E', 600: '#326541' },
        amber: { 300: '#F3BD5C', 400: '#E39B3B', 500: '#C97F24', 600: '#A8641B' },
        purple: { 300: '#C6A3C8', 400: '#9B6B9E', 500: '#845786', 600: '#6E4670' },
        blue: { 300: '#9FC4CF', 400: '#4A90A4', 500: '#3B7E91', 600: '#2F6878' },
        pink: { 300: '#F2B8A8', 400: '#E8A38C', 500: '#D9826A', 600: '#BF6A52' },
        // Natural neutrals
        cream: { DEFAULT: '#FBF7EF', 100: '#F6EFE2', 200: '#EDE3D0' },
        bark: { DEFAULT: '#2F2A22', 600: '#5A5246', 400: '#8A8072' },
        sky: { soft: '#DCEBF0' },
        // "Forest night" dark theme
        dark: {
          DEFAULT: '#111915',
          card: '#18221C',
          border: '#2A3A30',
          muted: '#34463A',
        },
      },
      fontFamily: {
        display: ['"Baloo Da 2"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        body: ['Nunito', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        bangla: ['"Hind Siliguri"', '"Baloo Da 2"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(47,42,34,0.04), 0 8px 24px rgba(47,42,34,0.06)',
        lift: '0 2px 4px rgba(47,42,34,0.05), 0 18px 40px rgba(47,42,34,0.12)',
        'glow-primary': '0 8px 24px rgba(63,125,78,0.25)',
        'glow-secondary': '0 8px 24px rgba(227,155,59,0.28)',
      },
      borderRadius: {
        blob: '42% 58% 63% 37% / 41% 44% 56% 59%',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        morph: 'morph 12s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(6deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        morph: {
          '0%, 100%': { borderRadius: '42% 58% 63% 37% / 41% 44% 56% 59%' },
          '50%': { borderRadius: '58% 42% 38% 62% / 55% 38% 62% 45%' },
        },
      },
    },
  },
  plugins: [],
};
