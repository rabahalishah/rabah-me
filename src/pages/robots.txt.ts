import type { APIRoute } from 'astro';

// Generated rather than kept in public/ because it contains the site origin.
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`,
  );
