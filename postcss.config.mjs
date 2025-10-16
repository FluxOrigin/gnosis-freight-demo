// postcss.config.mjs
/* eslint-env node */

// Tailwind v4 + PostCSS config (named export to satisfy ESLint)
const config = {
  plugins: {
    "@tailwindcss/postcss": {}, // <-- v4 plugin name
    autoprefixer: {},
  },
};

export default config;