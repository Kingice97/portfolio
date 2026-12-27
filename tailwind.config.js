/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {
    colors: { paper:'#F7F3EC', ink:'#16130E', accent:'#1E4D3B', accentdark:'#143628', line:'#D8D0C2', muted:'#5C554A' },
    fontFamily: { display:['Fraunces','Georgia','serif'], sans:['Inter','system-ui','sans-serif'], mono:['"IBM Plex Mono"','ui-monospace','monospace'] },
  }},
  plugins: [],
};
