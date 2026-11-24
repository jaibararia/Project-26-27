import js from "@eslint/js";
import gloabals from "globals";
import prettier from "eslint-config-prettier";

/** @type {import('eslint').Linter.Config[]} */
export default [
  js.configs.recommended,
  {
    files: ["**/*.js, **/*.jsx"],
    languageOptions: {
      globals: { ...gloabals.browser, ...gloabals.node },
      parserOptions: {
        ecmaVersion: {
          jsx: true,
        },
      },
    },
  },
  prettier,
];
