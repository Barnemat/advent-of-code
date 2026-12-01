import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: ["**/dist", "**/node_modules"],
  },
  ...tseslint.config([
    {
      files: ["**/*.?(m)ts?(x)", "**/*.?(m)js?(x)"],
      extends: [
        js.configs.recommended,
        ...tseslint.configs.strictTypeChecked,
        ...tseslint.configs.stylisticTypeChecked,
      ],
      languageOptions: {
        globals: globals.node,
        parserOptions: { projectService: true },
      },
      rules: {
        "no-unexpected-multiline": "off",
        "@typescript-eslint/no-deprecated": "warn",
        "@typescript-eslint/restrict-template-expressions": [
          "error",
          { allowNumber: true },
        ],
        "@typescript-eslint/prefer-nullish-coalescing": [
          "error",
          {
            ignorePrimitives: true,
          },
        ],
      },
    },
    {
      files: ["**/*.{js,mjs,cjs,jsx}"],
      ...tseslint.configs.disableTypeChecked,
    },
  ]),
];
