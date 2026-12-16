import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
    rules: { camelcase: ["error", { properties: "never" }] },
  },
  eslintConfigPrettier,
]); //It could be "off" or "warn" too         properties could be never/always. Never:- only check variable and functions. Always:- check obj, func and var.
