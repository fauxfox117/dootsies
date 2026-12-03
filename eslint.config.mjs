import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: [".open-next/**", ".next/**", ".wrangler/**", ".netlify/**"],
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat["jsx-runtime"],
  {
    rules: {
      // React 19 no longer performs propTypes checks for function components.
      "react/prop-types": "off",
    },
  },
  {
    files: ["src/load-test.js"],
    languageOptions: {
      globals: { __ENV: "readonly" },
    },
  },
]);
