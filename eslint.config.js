import { join } from "node:path";

import jsConfig from "@eslint/js";
import reactPlugin from "@eslint-react/eslint-plugin";
import stylisticPlugin from "@stylistic/eslint-plugin";
import parser from "@typescript-eslint/parser";
import vitestPlugin from "@vitest/eslint-plugin";
import prettierConfig from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import-x";
import perfectionistPlugin from "eslint-plugin-perfectionist";
import { Alphabet } from "eslint-plugin-perfectionist/alphabet";
import sortkeysPlugin from "eslint-plugin-sort-keys";
import tailwindcssPlugin from "eslint-plugin-tailwindcss";

/**
 * List of global variables or types.
 */
const GLOBAL_NAME_LIST = [
  "process",
  "console",
  "MediaQueryListEvent",
  "HTMLDivElement",
  "HTMLElementTagNameMap",
  "SVGElementTagNameMap",
  "HTMLElement",
  "EventTarget",
];

/**
 * Characters in the order of their codes, so that JSX props sort with uppercase names first, as `react/jsx-sort-props` did.
 */
const CHARACTER_CODE_ALPHABET = Alphabet.generateRecommendedAlphabet()
  .sortByCharCodeAt()
  .getCharacters();

/**
 * Settings of the TypeScript configuration of `eslint-plugin-import-x`.
 */
const IMPORT_SETTINGS = importPlugin.flatConfigs.typescript.settings;

/** @type { import("eslint").Linter.Config[] } */
export default [
  {
    ignores: ["**/dist/**"],
  },
  {
    files: ["**/*.{js,ts,jsx,tsx}"],
    ignores: ["dist/**/*", "node_modules/**/*"],
    languageOptions: {
      globals: {
        ...((keyList) => Object.fromEntries(keyList.map((key) => [key, true])))(
          GLOBAL_NAME_LIST,
        ),
      },
      parser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        sourceType: "module",
      },
    },
    plugins: {
      "@eslint-react": reactPlugin,
      "@stylistic": stylisticPlugin,
      "import-x": importPlugin,
      perfectionist: perfectionistPlugin,
      sortkeys: sortkeysPlugin,
      tailwindcss: tailwindcssPlugin,
    },
    rules: {
      ...jsConfig.configs.recommended.rules,
      ...importPlugin.flatConfigs.typescript.rules,
      ...tailwindcssPlugin.configs.recommended.rules,
      ...prettierConfig.rules,
      "arrow-body-style": ["error", "as-needed"],
      camelcase: [
        "error",
        {
          allow: ["^UNSAFE_"],
          properties: "always",
        },
      ],
      curly: "error",
      "default-case": "error",
      eqeqeq: [
        "error",
        "always",
        {
          null: "never",
        },
      ],
      "func-names": ["error", "always"],
      "id-length": [
        "error",
        {
          exceptions: [
            "_",
            "a",
            "b",
            "fs",
            "i",
            "id",
            "io",
            "j",
            "on",
            "to",
            "x",
            "y",
          ],
          min: 3,
          properties: "never",
        },
      ],
      // Intrinsic elements take the property names of React, such as `className`, which Preact supports as well
      "@eslint-react/dom-no-unknown-property": "error",
      "@stylistic/jsx-curly-brace-presence": [
        "error",
        {
          children: "ignore",
          props: "never",
        },
      ],
      "@stylistic/jsx-shorthand-boolean": "error",
      "import-x/extensions": ["error", "always", { ignorePackages: true }],
      "import-x/no-duplicates": "error",
      "import-x/order": [
        "error",
        {
          alphabetize: {
            order: "asc",
          },
          "newlines-between": "always",
        },
      ],
      "jest/no-deprecated-functions": "off",
      "line-comment-position": [
        "error",
        {
          position: "above",
        },
      ],
      "no-console": [
        "error",
        {
          allow: ["warn", "error"],
        },
      ],
      "no-irregular-whitespace": [
        "error",
        {
          skipStrings: true,
          skipTemplates: true,
        },
      ],
      "no-param-reassign": "error",
      "no-redeclare": "off",
      "no-sequences": "error",
      "no-unused-vars": "off",
      "no-var": "error",
      "object-shorthand": ["error", "properties"],
      "perfectionist/sort-jsx-props": [
        "error",
        {
          alphabet: CHARACTER_CODE_ALPHABET,
          ignoreCase: false,
          type: "custom",
        },
      ],
      "prefer-arrow-callback": ["error", { allowNamedFunctions: true }],
      "prefer-const": "error",
      "prettier/prettier": "off",
      quotes: [
        "error",
        "double",
        {
          allowTemplateLiterals: false,
          avoidEscape: true,
        },
      ],
      "sort-imports": [
        "error",
        {
          allowSeparatedGroups: true,
          ignoreCase: false,
          ignoreDeclarationSort: true,
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ["none", "all", "multiple", "single"],
        },
      ],
      "sort-keys": "off",
      // "sortkeys/sort-keys-fix": [
      //   "error",
      //   "asc",
      //   { caseSensitive: false, minKeys: 2, natural: true },
      // ],
      "spaced-comment": [
        "error",
        "always",
        {
          line: {
            markers: ["/"],
          },
        },
      ],
      "tailwindcss/classnames-order": "off",
      "tailwindcss/no-custom-classname": "off",
    },
    settings: {
      "import-x/extensions": IMPORT_SETTINGS["import-x/extensions"],
      "import-x/external-module-folders": [
        ...IMPORT_SETTINGS["import-x/external-module-folders"],
        // The fixture apps import the packed package from there
        "tests/fixtures/node_modules",
      ],
      "import-x/parsers": IMPORT_SETTINGS["import-x/parsers"],
      // Resolves modules as Node does, like `eslint-plugin-import` did, instead of through the TypeScript resolver package that the TypeScript configuration expects
      "import-x/resolver-next": [importPlugin.createNodeResolver()],
      tailwindcss: {
        // Resolves from this file, because the plugin resolves relative paths from the nearest package, which differs for the fixture apps
        cssConfigPath: join(import.meta.dirname, "src", "main.css"),
      },
    },
  },
  {
    files: ["**/*.test.ts", "**/*.test.tsx"],
    plugins: {
      vitest: vitestPlugin,
    },
    rules: {
      ...vitestPlugin.configs.recommended.rules,
    },
  },
];
