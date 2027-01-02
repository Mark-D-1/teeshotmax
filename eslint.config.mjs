import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Written by npm run generate.
    "generated/**",
  ]),
  {
    rules: {
      // Pictures are already sized by lib/thumb.ts, and many only get their address after a tap.
      "@next/next/no-img-element": "off",
      // The pages made from content/ run their scripts on a full page load only.
      "@next/next/no-location-assign-relative-destination": "off",
    },
  },
  {
    // Plain scripts for older browsers: `catch (e)` needs its name there.
    files: ["public/**/*.js"],
    rules: { "@typescript-eslint/no-unused-vars": ["warn", { caughtErrors: "none" }] },
  },
]);

export default eslintConfig;
