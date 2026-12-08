import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "Property[key.name='dangerouslyAllowBrowser']",
          message:
            "Do not enable dangerouslyAllowBrowser on TypeSafeClient — keep SDK calls server-only (import 'server-only') and run server tests in the Node Vitest environment.",
        },
        {
          selector: "MemberExpression[property.name='dangerouslyAllowBrowser']",
          message:
            "Do not reference dangerouslyAllowBrowser — keep TypeSafeClient server-only.",
        },
        {
          selector: "TSAsExpression[typeAnnotation.type='TSAnyKeyword']",
          message:
            "Do not use `as any`. For intentionally invalid SDK fixtures, cast through `unknown` via test/helpers/invalid-sdk-response.ts.",
        },
      ],
    },
  },
  {
    files: ["lib/**/*.{ts,tsx}", "app/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Property[key.name='dangerouslyAllowBrowser']",
          message:
            "Do not enable dangerouslyAllowBrowser on TypeSafeClient — keep SDK calls server-only (import 'server-only') and run server tests in the Node Vitest environment.",
        },
        {
          selector: "MemberExpression[property.name='dangerouslyAllowBrowser']",
          message:
            "Do not reference dangerouslyAllowBrowser — keep TypeSafeClient server-only.",
        },
        {
          selector: "TSAsExpression[typeAnnotation.type='TSAnyKeyword']",
          message:
            "Do not use `as any`. For intentionally invalid SDK fixtures, cast through `unknown` via test/helpers/invalid-sdk-response.ts.",
        },
        {
          selector:
            "TSAsExpression:has(TSTypeReference > Identifier[name=/^(Category|StackFit)$/])",
          message:
            "Do not assert Category/StackFit with `as`. Validate SDK responses with RawJevResponseSchema.safeParse() and use the parsed result.",
        },
      ],
    },
  },
  {
    files: ["test/helpers/invalid-sdk-response.ts"],
    rules: {
      "no-restricted-syntax": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
