import { site } from '@/config/site';

export interface SeoInput {
  /** Page title without the site name. Omit on the home page. */
  title?: string | undefined;
  description?: string | undefined;
  /** Overrides the page's own URL, for content first published elsewhere. */
  canonicalURL?: string | undefined;
  /** Social image: a path on this site or an absolute URL. */
  image?: string | undefined;
  /** Set on articles only. */
  article?:
    | {
        publishedTime: Date;
        modifiedTime?: Date | undefined;
        section?: string | undefined;
        tags?: string[] | undefined;
      }
    | undefined;
}

/** Resolves page input and site defaults into the values rendered in <head>. */
export function resolveSeo(input: SeoInput, pageURL: URL) {
  return {
    title: input.title ? `${input.title} | ${site.name}` : site.name,
    ogTitle: input.title ?? site.name,
    description: input.description ?? site.description,
    canonicalURL: input.canonicalURL ?? pageURL.href,
    image: input.image && new URL(input.image, pageURL).href,
    article: input.article,
  };
}

type ResolvedSeo = ReturnType<typeof resolveSeo>;

/** schema.org BlogPosting for an article page, or undefined for other pages. */
export function articleSchema(seo: ResolvedSeo) {
  if (!seo.article) return undefined;
  const { publishedTime, modifiedTime, section, tags } = seo.article;
  // JSON.stringify drops the undefined fields.
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: seo.ogTitle,
    description: seo.description || undefined,
    url: seo.canonicalURL,
    image: seo.image,
    datePublished: publishedTime.toISOString(),
    dateModified: modifiedTime?.toISOString(),
    articleSection: section,
    keywords: tags?.length ? tags : undefined,
    author: site.author ? { '@type': 'Person', name: site.author } : undefined,
  };
}

/** Serializes JSON-LD so that content cannot close the <script> element. */
export function serializeJsonLd(schema: object) {
  return JSON.stringify(schema).replaceAll('<', '\\u003c');
}
