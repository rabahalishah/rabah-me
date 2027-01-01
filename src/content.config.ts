import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Rejects null and numbers, which plain coercion would turn into a 1970 date.
const date = z
  .union([z.date(), z.string()], { error: 'Expected a date like 2026-01-15' })
  .pipe(z.coerce.date());
const httpUrl = z.url({ protocol: /^https?$/ });

// Strict objects make a misspelled field (such as `drafts: true`) fail the
// build instead of being ignored.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.mdx' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1),
      pubDate: date,
      updatedDate: date.optional(),
      tags: z.array(z.string()).default([]),
      category: z.string().optional(),
      draft: z.boolean().default(false),
      coverImage: image().optional(),
      canonicalURL: httpUrl.optional(),
      // The article lives on another site: its card links there and no page is
      // generated here.
      externalURL: httpUrl.optional(),
    }),
});

// Provisional: finalize with the project content specification.
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1),
      /** For the projects list, when the title is long. */
      shortTitle: z.string().optional(),
      /** Short label shown under the title, such as "Web app / API". */
      discipline: z.string().optional(),
      /** Your part in it, and when. Shown beside the case study. */
      role: z.string().optional(),
      period: z.string().optional(),
      /** Position in the projects list, lowest first. */
      order: z.number().default(100),
      technologies: z.array(z.string()).default([]),
      repositoryURL: httpUrl.optional(),
      liveURL: httpUrl.optional(),
      /** Text for the liveURL link. */
      liveLabel: z.string().default('Try it'),
      draft: z.boolean().default(false),
      coverImage: image().optional(),
    }),
});

const month = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Expected a month like 2026-01');

const role = z.strictObject({
  title: z.string(),
  /** Shown in brackets after the title, such as "Contract". */
  type: z.string().optional(),
  start: month,
  /** Omit for a current role. */
  end: month.optional(),
  summary: z.string().optional(),
  highlights: z.array(z.string()).default([]),
  /** Further groups of highlights, each under its own heading. */
  sections: z
    .array(
      z.strictObject({
        title: z.string(),
        /** Page the heading links to. */
        href: z.string().optional(),
        highlights: z.array(z.string()),
      }),
    )
    .default([]),
  technologies: z.array(z.string()).default([]),
});

const work = defineCollection({
  loader: file('src/content/work.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      company: z.string(),
      logo: image(),
      url: httpUrl.optional(),
      location: z.string().optional(),
      /** At least one, newest first. */
      roles: z.tuple([role], role),
    }),
});

const education = defineCollection({
  loader: file('src/content/education.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      type: z.enum(['degree', 'course']),
      /** Position in its list, lowest first. */
      order: z.number(),
      title: z.string(),
      provider: z.string(),
      instructor: z.string().optional(),
      logo: image(),
      url: httpUrl,
      location: z.string().optional(),
      start: month.optional(),
      end: month.optional(),
    }),
});

const reads = defineCollection({
  loader: file('src/content/reads.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      type: z.enum(['book', 'article']),
      title: z.string(),
      author: z.string(),
      cover: image().optional(),
      url: httpUrl,
      /** When you read it. Newest entries are listed first. */
      read: month.optional(),
      note: z.string().optional(),
    }),
});

export const collections = { blog, projects, work, education, reads };
