/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // Sampled from the logo (_fb-pack/images/profile.jpg)
        brand: '#1B4384',   // "LOVERIDGE" lettering and the lion's body
        deep: '#09285A',    // the lion's dark outline: dark bands, hero overlay tint
        sky: '#76A3D7',     // "ELECTRICS" lettering: supporting colour, graphics
        action: '#ECC448',  // "DOMESTIC & COMMERCIAL" and the screwdriver handle: Call / quote buttons only
        // Neutrals tinted toward the brand navy
        ink: '#0E1F3D',     // body text
        surface: '#F3F6FC', // lightest tone in the van banner (cover.jpg)
        mist: '#E3E9F3',    // alternate band, a step darker than surface
        steel: '#5C6779',   // secondary text, darkened from the banner's #868B96 for contrast
      },
      fontFamily: {
        // Squared, engineered capitals like the LOVERIDGE ELECTRICS lettering
        display: ['Tomorrow', '"Arial Narrow"', 'system-ui', 'sans-serif'],
        sans: ['"Libre Franklin Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { site: '76rem' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
