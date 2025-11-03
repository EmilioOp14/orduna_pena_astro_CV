/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'
  ],
  theme: {
        extend: {
          // FUENTE
          fontFamily: { sans: ['Montserrat', 'ui-sans-serif', 'system-ui'] },
          // PALETA DE COLORES
          colors: {
            brand: {
              DEFAULT: '#314C53',
            },
            accent: '#BBDEC6',
            surface: '#F7F8FC',
            ink: '#010300',
            muted: '#5A7F78',
            card: '#314C53'
          },
          dropShadow: { soft: '0 10px 30px rgba(0,0,0,.08)' }
        }
      },
  plugins: [],
  // Opcional:
  // darkMode: 'class',
};