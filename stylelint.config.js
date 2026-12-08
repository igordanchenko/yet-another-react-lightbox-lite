/** @type {import("stylelint").Config} */
export default {
  // the dev playground is not shipped; keeps lint-staged's *.css from checking it
  ignoreFiles: ["dev/**"],
  extends: ["stylelint-config-recommended"],
  plugins: ["stylelint-plugin-use-baseline"],
  rules: {
    // Keep in sync with the Baseline year in .browserslistrc
    "plugin/use-baseline": [
      true,
      {
        available: 2022,
        // lightningcss flattens nesting for the .browserslistrc targets
        ignoreSelectors: ["nesting"],
        // progressive enhancement; without it, the lightbox opens without a fade-in
        ignoreAtRules: ["starting-style"],
        ignoreProperties: {
          // Baseline 2023 covers outlines following border-radius; outlines themselves work everywhere
          outline: [/./],
          // lightningcss adds the -webkit- prefix Safari needs
          "user-select": [/./],
          // progressive enhancement; the lightbox works without it
          "overscroll-behavior": [/./],
        },
      },
    ],
  },
};
