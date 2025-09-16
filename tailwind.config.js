/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 14% 10%)',
        surface: 'hsl(220 14% 15%)',
        accent: 'hsl(176 72% 50%)',
        primary: 'hsl(220 89% 60%)',
        danger: 'hsl(0 86% 60%)',
        success: 'hsl(120 60% 50%)',
        warning: 'hsl(38 92% 50%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 70%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.2)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      }
    },
  },
  plugins: [],
}