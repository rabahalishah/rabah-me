import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist/', '.astro/', '.vercel/']),
  js.configs.recommended,
  tseslint.configs.strict,
  astro.configs.recommended,
  {
    // TypeScript already reports undefined identifiers, with better accuracy.
    rules: { 'no-undef': 'off' },
  },
]);
