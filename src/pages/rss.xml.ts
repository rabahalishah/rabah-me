import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '@/config/site';
import { getPosts } from '@/lib/content';

export const GET: APIRoute = async ({ site: origin }) => {
  if (!origin) throw new Error('`site` must be set in astro.config.mjs');
  const posts = await getPosts();
  return rss({
    title: site.name,
    // RSS requires a channel description.
    description: site.description || site.name,
    site: origin,
    trailingSlash: false,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      link: data.externalURL ?? `/blog/${id}`,
    })),
  });
};
