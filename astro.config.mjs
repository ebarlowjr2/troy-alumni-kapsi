import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Every page is pre-built as static HTML. Only the two sign-in routes under /api/ run on the server.
export default defineConfig({
  site: process.env.SITE_URL || 'https://troyalumnikapsi.com',
  trailingSlash: 'ignore',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/thank-you') })],
});
