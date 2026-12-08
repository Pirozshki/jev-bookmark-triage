import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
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
      ],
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
