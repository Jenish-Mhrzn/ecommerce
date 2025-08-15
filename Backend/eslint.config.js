import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    // Apply to backend JS files
    files: ["backend/**/*.{js,mjs,cjs}"],

    // Node plugin (optional if using js plugin)
    plugins: { js },

    // Recommended JS rules
    extends: ["js/recommended"],

    // Node environment globals
    languageOptions: {
      globals: {
        ...globals.node, // Node globals like process, __dirname
      },
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },

    rules: {
      "no-undef": "off", // Disable no-undef for backend files
    },
  },
]);
