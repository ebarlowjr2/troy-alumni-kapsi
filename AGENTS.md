# Troy Alumni Chapter website: guide for editors and AI agents

Static site built with [Astro](https://astro.build), hosted on Vercel, deployed automatically on every push to `main`.
There is no database: **all content lives in this repo as Markdown, JSON and image files.**

Non-technical editors use the **admin editor at `/admin`** (Sveltia CMS, a Decap-compatible Git-based editor).
They sign in with GitHub; every save is a commit to `main`, and Vercel redeploys in about a minute.
Agents and developers can edit the same files directly. Setup and transfer steps: `docs/HANDOFF.md`.

## Where to change things

| To change... | Edit |
|---|---|
| Site name, email, donate link, scholarship link, social links, menu, scholarship pop-up | `src/data/site.json` |
| Home page slider, "Kappa Alpha Psi" text, the four photo tiles, "Our Purpose" | `src/data/home.json` |
| Chapter officers and board | `src/data/leadership.json` |
| TAKO mission, address, officers, board | `src/data/tako.json` |
| History page text and 2011-2014 timeline | `src/content/pages/history.md` |
| Programs page text | `src/content/pages/programs.md` |
| Events (upcoming and past) and their photo galleries | `src/content/events/*.md` (one file per event) |
| Photos | `public/images/...` |
| PDFs and downloads | `public/files/...` |
| Home page layout | `src/pages/index.astro` |
| Contact form | `src/pages/contact.astro` (sends to the chapter email through formsubmit.co) |
| Admin editor forms | `src/pages/admin/index.astro` (CMS config) |
| Admin GitHub sign-in | `src/pages/api/auth.ts`, `src/pages/api/callback.ts` |
| Colors and styles | `src/styles/global.css` |

## Common tasks

**Add an event**: all events appear on the one `/events` page. Create `src/content/events/<year>-<short-name>.md`:

```md
---
title: 2027 TAC Scholarship Breakfast
year: 2027
order: 5
upcoming: true
date: January 30, 2027
time: 9am-12pm
location: Colley Senior Center, Troy, AL
cover: /images/events/2027-breakfast-flyer.webp
photos:
  - /images/events/2027-breakfast-1.webp
  - /images/events/2027-breakfast-2.webp
links:
  - label: Scholarship Application
    url: https://...
---

Description of the event in plain Markdown.
```

`order` sets the position on the Events page (lower numbers show higher up; existing events use 10, 20, 30...).
`photos` is the gallery, shown in list order. Put image files under `public/images/events/` and list them here;
photos not listed are not shown. `cover` is the flyer shown for upcoming events.
After the event, set `upcoming: false` and add the photos.

**Turn off the scholarship pop-up**: set `popup.enabled` to `false` in `src/data/site.json`.

**Change an officer**: edit the `name`, `role` and `photo` in `src/data/leadership.json`.
Put the photo at `public/images/people/<first-last>.jpg`. If the photo file is missing, initials are shown.

**Programs gallery**: the `photos` list in `src/content/pages/programs.md`.

**Add a page**: add `src/pages/<name>.astro` (copy `contact.astro` as a template) and add it to `nav` in `src/data/site.json`.

## Design

The design deliberately matches the original WordPress site (the audience includes older members): same menu, same page banners, same section order, large text. Keep changes consistent with it.

## Keeping the admin editor in sync

The editor forms in `src/pages/admin/index.astro` must match the content files. If you add, rename or remove a
field in `src/content.config.ts` or a `src/data/*.json` file, update the matching field in the editor config too;
otherwise the editor drops unknown fields when it saves. Don't hardcode a GitHub account or repo: the editor
reads it from Vercel's `VERCEL_GIT_REPO_OWNER`/`VERCEL_GIT_REPO_SLUG` (or `CMS_GITHUB_REPO`).

## Rules

- Keep photos under ~500 KB: resize to max 1600px wide before committing.
- Never commit passwords, API keys or `.env` files.
- Run `npm run build` before pushing; it must succeed. Vercel builds every push to `main`; pull requests get a preview URL.

## Local development

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # production build into dist/
```
