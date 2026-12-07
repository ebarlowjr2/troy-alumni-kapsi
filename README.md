# troyalumnikapsi.com

> **TODO:** set up the GitHub OAuth App for admin sign-in. See the top of [docs/HANDOFF.md](docs/HANDOFF.md).

Website of the Troy Alumni Chapter of Kappa Alpha Psi Fraternity, Inc. and the Troy Alumni Kommunity Outreach Foundation (TAKO).

Migrated from WordPress to a static [Astro](https://astro.build) site hosted on Vercel. No WordPress, no plugins, no admin login to attack.

- **Editing content:** chapter editors use the admin editor at `/admin`. Agents and developers: see [AGENTS.md](AGENTS.md).
- **Handing the site over / setting up the editor:** see [docs/HANDOFF.md](docs/HANDOFF.md).
- **Local dev:** `npm install && npm run dev`
- **Deploy:** push to `main`; Vercel builds and publishes automatically.

## Migration notes

- Content was copied from the live WordPress site in December 2026.
- Photos and PDFs were imported with `node scripts/import-media.mjs` (list in `scripts/media-manifest.json`). The script can be deleted once all media is committed.
- The old site had been compromised: about 100 injected casino/gambling posts and a hijacked page title. None of that was migrated.
- Template leftovers on the old home page (merchandise "Buy now" items with no links, a 2018 "Seeking facilitators" news item, and a sample "Leadership Annual Conference" event in California) were not migrated.
- The contact form now sends through formsubmit.co. The first message sent triggers a one-time activation email to troyalumnikapsi@gmail.com that must be confirmed.
- The old "2025 TAC Chapter Retreat" gallery showed the same photos as the 2024 retreat; it has been kept as-is and flagged in its event file.
- Redirects from old WordPress URLs (`/contacts/`, `/troy-alumni-kommunity-outreach/`, `/wp-admin`, etc.) are in `vercel.json`.
