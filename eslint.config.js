const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      sourceType: "script",
      globals: {
        ...globals.browser,
        gsap: "readonly",
        ScrollTrigger: "readonly",
        gtag: "readonly",
        fbq: "readonly",
        dataLayer: "readonly",
        erros24: "readonly",
      },
    },
    rules: {
      "no-undef": "error",
      "no-var": "warn",
      "prefer-const": "warn",
      "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
      "no-empty": "warn",
    },
  },
  {
    files: ["eslint.config.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node,
      },
    },
  },
  {
    ignores: ["node_modules/**", "functions/**", "tests/**", "scripts/**", "docs/**"],
  },
];
