// ESLint (flat config): Next.js' recommended rules (Core Web Vitals + TypeScript). Run with `npm run lint`.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: [".next/**", "node_modules/**", "public/**", "next-env.d.ts", "tests/.mail/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Links between pages are deliberately plain <a> (full page load): the home page is a long one-page site whose
      // anchor jumps (#destinations, #contact…) are tuned for a fresh load, and the error pages must reload to recover.
      "@next/next/no-html-link-for-pages": "off",
      // `const { at, page, ...content } = lead` drops fields on purpose
      "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true, argsIgnorePattern: "^_" }],
    },
  },
];

export default config;
