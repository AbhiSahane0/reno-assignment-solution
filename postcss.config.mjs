const config = {
  plugins: ["@tailwindcss/postcss"],
  theme: {
    extend: {
      fontFamily: {
        // "font-sans" will now mean Poppins
        sans: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
};

export default config;
