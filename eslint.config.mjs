import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // eslint-config-next already registers the jsx-a11y plugin but enables only a
  // handful of its rules. Turn on the full recommended set without re-registering
  // the plugin (which would throw "Cannot redefine plugin").
  { rules: jsxA11y.flatConfigs.recommended.rules },
  // Unused code is checked here, not by tsc's noUnused*: those also cover the
  // type files `next dev` generates in .next/dev, which have unused imports and
  // then fail typecheck and build. As strict as tsc was: an error, every
  // parameter counts, and a leading underscore marks one as deliberate.
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { args: "all", argsIgnorePattern: "^_" },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
