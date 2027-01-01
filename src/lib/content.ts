import { getCollection } from 'astro:content';

/**
 * Drafts are visible in the dev server and excluded from every build. Always
 * read collections through these functions so that routes, listings and the RSS
 * feed (and so the sitemap and search index) agree on what is published.
 */
const isVisible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft;

/** Blog posts, newest first. */
export async function getPosts() {
  const posts = await getCollection('blog', isVisible);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** Project case studies in their configured order. */
export async function getProjects() {
  const projects = await getCollection('projects', isVisible);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Companies, current one first, then by most recent end date. */
export async function getWork() {
  const work = await getCollection('work');
  // Any character above the digits sorts a missing end date first.
  const key = ({ data }: (typeof work)[number]) =>
    `${data.roles[0].end ?? '~'} ${data.roles[0].start}`;
  return work.sort((a, b) => (key(a) < key(b) ? 1 : -1));
}

/** Degrees or courses in their configured order. */
export async function getEducation(type: 'degree' | 'course') {
  const entries = await getCollection(
    'education',
    ({ data }) => data.type === type,
  );
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Books or articles, most recently read first. */
export async function getReads(type: 'book' | 'article') {
  const reads = await getCollection('reads', ({ data }) => data.type === type);
  return reads.sort((a, b) =>
    (b.data.read ?? '').localeCompare(a.data.read ?? ''),
  );
}
