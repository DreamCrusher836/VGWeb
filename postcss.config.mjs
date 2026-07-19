/**
 * PostCSS — Tailwind CSS v3.4 (config-based) + Autoprefixer.
 * NOTE: This project intentionally uses Tailwind v3.4 (JS/TS config tokens),
 * NOT Tailwind v4's CSS-first pipeline. Do not add "@tailwindcss/postcss".
 */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
