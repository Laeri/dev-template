import { createRequire } from "node:module"
import babelParser from "@babel/eslint-parser"
import js from "@eslint/js"
import eslintConfigPrettier from "eslint-config-prettier"
import turboPlugin from "eslint-plugin-turbo"

const require = createRequire(import.meta.url)

const typeSafetyMessage =
  "Narrow with a type guard, parse with zod, or use `satisfies` instead."

/**
 * Bans type assertions and `any`. These are syntax selectors rather than
 * typescript-eslint rules because files are parsed with Babel. `as const` is
 * allowed: it only narrows a literal and can't hide a type error.
 */
const noUnsafeTypes = [
  {
    selector:
      "TSAsExpression:not([typeAnnotation.type='TSTypeReference'][typeAnnotation.typeName.name='const'])",
    message: `Type assertions (\`as T\`) are not allowed. ${typeSafetyMessage}`,
  },
  {
    selector:
      "TSTypeAssertion:not([typeAnnotation.type='TSTypeReference'][typeAnnotation.typeName.name='const'])",
    message: `Type assertions (\`<T>value\`) are not allowed. ${typeSafetyMessage}`,
  },
  {
    selector: "TSNonNullExpression",
    message:
      "Non-null assertions (`value!`) are not allowed. Check for null or undefined instead.",
  },
  {
    selector: "TSAnyKeyword",
    message: "`any` is not allowed. Use `unknown` or a precise type.",
  },
]

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  js.configs.recommended,
  eslintConfigPrettier,
  {
    // Without this, ESLint only lints JavaScript files.
    files: ["**/*.{js,mjs,cjs,jsx,ts,tsx,mts,cts}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: [require.resolve("@babel/preset-typescript")],
        },
      },
    },
    plugins: {
      turbo: turboPlugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
    },
  },
  {
    // Not enabled for .ts files, where it would make `<T>value` a syntax error.
    files: ["**/*.{jsx,tsx}"],
    languageOptions: {
      parserOptions: {
        babelOptions: {
          parserOpts: { plugins: ["jsx"] },
        },
      },
    },
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    rules: {
      // These core rules don't understand types and report false positives.
      // TypeScript itself reports undefined names.
      "no-undef": "off",
      "no-unused-vars": "off",
      "no-restricted-syntax": ["error", ...noUnsafeTypes],
    },
  },
  {
    ignores: ["dist/**"],
  },
]
