// export default {
//   plugins: {
//     tailwindcss: {},
//     autoprefixer: {},
//   },
// }

module.exports = {
  plugins: {
    "@tailwindcss/postcss": {}, // <-- correct modern plugin
    autoprefixer: {},
  },
};