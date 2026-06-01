import js from "@eslint/js";
import globals from "globals";
import reactPlugin from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ...js.configs.recommended,
    languageOptions: { globals: globals.browser },
  },
  {
    ...reactPlugin.configs.flat.recommended,
    languageOptions: { globals: globals.browser },
  },
]);