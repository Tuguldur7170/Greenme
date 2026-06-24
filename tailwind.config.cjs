module.exports = {
  content: [
    'index.html',
    './src/**/*.{js,ts,jsx,tsx,html}'
  ],
  theme: {
    extend: {
      colors: {
        mint: '#A7F3D0',
        primary: '#10B981',
        deep: '#047857',
        bg: '#F3F4F6',
        txt: '#374151'
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
