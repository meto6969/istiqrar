/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // حذفنا sky من هنا لنستخدم درجاته الافتراضية (sky-500, sky-600, etc)
        primary: '#021526', // الكحلي الغامق
        gold: '#D4AF37',    // الذهبي
        // يمكنك إضافة لونك الخاص باسم آخر إذا أردت، مثلاً:
        customSky: '#009ef7', 
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}