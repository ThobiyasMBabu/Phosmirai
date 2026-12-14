export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { navy: '#07050B', navy2: '#000000', turq: '#FF2BC2', cyan: '#20E8FF', gold: '#B94CFF' },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        heroTagline: ['Outfit', 'sans-serif'],
        heroBody: ['Manrope', 'sans-serif'],
        heroMono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
