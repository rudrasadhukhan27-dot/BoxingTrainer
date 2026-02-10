/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Your custom colors
        'boxing-bg': '#000000',
        'boxing-primary': '#8E1616',
        'boxing-secondary': '#261FB3',
        'boxing-text-main': '#FBE4D6',
        'boxing-text-muted': '#F8EEDF',

        'boxing-cream': '#FBE4D6',  
        'boxing-blue': '#261FB3',
        'boxing-red': '#8E1616',
        
        
        // Aliases for easier use
        'primary': '#8E1616',
        'secondary': '#261FB3',
        'accent': '#8E1616',
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(to bottom right, #8E1616, #6B1010)',
        'bg-gradient': 'linear-gradient(to bottom right, #000000, #000000)',
        'secondary-gradient': 'linear-gradient(to bottom right, #261FB3, #1A1499)',
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(142, 22, 22, 0.4)',
        'glow-secondary': '0 0 20px rgba(38, 31, 179, 0.5)',

        'boxing-primary': '0 4px 14px 0 rgba(142, 22, 22, 0.4)',
        'boxing-primary-lg': '0 6px 20px 0 rgba(142, 22, 22, 0.6)',
        'boxing-secondary': '0 4px 14px 0 rgba(38, 31, 179, 0.5)',
        'boxing-secondary-lg': '0 6px 20px 0 rgba(38, 31, 179, 0.7)',
      }
    },
  },
  plugins: [],
}