import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Obyčejné odkazy <a> na vnitřní stránky jsou záměr: na statickém hostingu komponenta Link
    // jen stahuje data cílové stránky navíc. Viz docs/ARCHITECTURE.md, oddíl Odkazy bez přednačítání.
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "no-restricted-imports": ["error", { paths: [{ name: "next/link", message: "Použijte obyčejný odkaz <a>. Viz docs/ARCHITECTURE.md, oddíl Odkazy bez přednačítání." }] }],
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
