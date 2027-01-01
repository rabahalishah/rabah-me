// @ts-check
import { existsSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Astro does not load .env files before evaluating this config.
if (existsSync('.env')) process.loadEnvFile('.env');

/** The only place the site origin is resolved. Elsewhere, use `Astro.site`. */
function resolveSiteOrigin() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;

  // Set by Vercel on every deployment, including previews, so preview pages
  // carry canonical URLs that point at production.
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelDomain) return `https://${vercelDomain}`;

  return 'http://localhost:4321';
}

export default defineConfig({
  site: resolveSiteOrigin(),
  output: 'static',
  trailingSlash: 'never',
  integrations: [mdx(), react(), sitemap()],
  // Downloaded at build time and served from this site. DM Sans stands in for
  // Visuelt Pro, which needs a paid licence.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      weights: ['400', '500', '700'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Roboto',
      cssVariable: '--font-roboto',
      weights: ['400'],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
