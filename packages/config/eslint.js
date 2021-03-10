/**
 * Shared ESLint configuration for the monorepo.
 * Each app/package extends this base config and can override rules as needed.
 *
 * Usage in a workspace:
 *   // .eslintrc.js
 *   module.exports = require("@idirdev/config/eslint");
 */
module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  plugins: ["@typescript-eslint"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
  ],
  env: {
    node: true,
    browser: true,
    es2022: true,
  },
  rules: {
    // Enforce consistent style
    "@typescript-eslint/no-unused-vars": [
      "warn",
      { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
    ],
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/consistent-type-imports": [
      "error",
      { prefer: "type-imports" },
    ],

    // General best practices
    "no-console": ["warn", { allow: ["warn", "error", "info"] }],
    "no-debugger": "error",
    "prefer-const": "error",
    "no-var": "error",
    "eqeqeq": ["error", "always"],
    "curly": ["error", "all"],
  },
  ignorePatterns: [
    "node_modules/",
    "dist/",
    ".turbo/",
    ".next/",
    "coverage/",
  ],
};
