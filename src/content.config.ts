import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Field names here must stay in sync with the admin editor config in src/pages/admin/index.astro.

// Events: one Markdown file per event in src/content/events/. All are shown on /events.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    year: z.coerce.number(),
    order: z.coerce.number().default(0),   // position on the Events page (lower = higher up)
    upcoming: z.boolean().default(false),
    date: z.string().optional().nullable(),       // e.g. "January 31, 2026"
    time: z.string().optional().nullable(),       // e.g. "9am-12pm"
    location: z.string().optional().nullable(),
    cover: z.string().optional().nullable(),      // flyer image, e.g. /images/events/x/cover.jpg
    photos: z.array(z.string()).default([]),      // gallery images, in display order
    links: z.array(z.object({ label: z.string(), url: z.string() })).nullable().default([]).transform((v) => v ?? []),
  }),
});

// Text pages (history, programs) in src/content/pages/.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional().nullable(),
    photos: z.array(z.string()).default([]),
    timeline: z.array(z.object({ year: z.coerce.string(), text: z.string() })).default([]),
  }),
});

export const collections = { events, pages };
