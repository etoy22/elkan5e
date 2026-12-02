import js from "@eslint/js";
import eslintPluginPrettier from "eslint-plugin-prettier";
import eslintConfigPrettier from "eslint-config-prettier";
import globals from "globals";

export default [
  js.configs.recommended,
  eslintConfigPrettier,
  {
    files: ["src/**/*.mjs", "scripts/**/*.mjs", ".github/workflows/scripts/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        // Foundry, dnd5e and module globals
        foundry: "readonly",
        game: "readonly",
        dnd5e: "readonly",
        canvas: "readonly",
        ui: "readonly",
        CONFIG: "readonly",
        CONST: "readonly",
        Roll: "readonly",
        MidiQOL: "readonly",
        socketlib: "readonly",
        Token: "readonly",
        fromUuid: "readonly",
        fromUuidSync: "readonly",
        token: "readonly",
        ChatMessage: "readonly",
        getProperty: "readonly",
        actor: "readonly",
        activity: "readonly",
        Hooks: "readonly",
        FormApplication: "readonly",
        macroItem: "readonly",
        Dialog: "readonly",
      },
    },
    plugins: {
      prettier: eslintPluginPrettier,
    },
    rules: {
      semi: ["error", "always"],
      "comma-dangle": ["error", "always-multiline"],
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "prettier/prettier": "error",
    },
  },
];
