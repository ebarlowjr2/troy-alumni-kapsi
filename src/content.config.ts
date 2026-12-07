import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Events: one Markdown file per event in src/content/events/.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    order: z.number().default(0),     // position on the Events page (lower = higher up); newest first
    date: z.string().optional(),        // e.g. "January 31, 2026"
    time: z.string().optional(),        // e.g. "9am-12pm"
    location: z.string().optional(),
    upcoming: z.boolean().default(false),
    cover: z.string().optional(),       // path under /public, e.g. /images/events/x/cover.jpg
    gallery: z.string().optional(),     // folder name under public/images/events/
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

// Simple text pages (history, programs) in src/content/pages/.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    gallery: z.string().optional(),     // folder under public/images/
    timeline: z.array(z.object({ year: z.string(), text: z.string() })).default([]),
  }),
});

export const collections = { events, pages };
