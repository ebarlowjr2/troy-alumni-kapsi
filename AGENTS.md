# Troy Alumni Chapter website: guide for editors and AI agents

Static site built with [Astro](https://astro.build), hosted on Vercel, deployed automatically on every push to `main`.
There is no database, admin panel or login: **all content lives in this repo as Markdown, JSON and image files.**

## Where to change things

| To change... | Edit |
|---|---|
| Site name, email, donate link, scholarship link, social links, menu, scholarship pop-up | `src/data/site.json` |
| Home page slider, "Kappa Alpha Psi" text, the four photo tiles, "Our Purpose" | `src/data/home.json` |
| Chapter officers and board | `src/data/leadership.json` |
| TAKO mission, address, officers, board | `src/data/tako.json` |
| History page text and 2011-2014 timeline | `src/content/pages/history.md` |
| Programs page text | `src/content/pages/programs.md` |
| Events (upcoming and past) | `src/content/events/*.md` (one file per event) |
| Photos | `public/images/...` |
| PDFs and downloads | `public/files/...` |
| Home page layout | `src/pages/index.astro` |
| Contact form | `src/pages/contact.astro` (sends to the chapter email through formsubmit.co) |
| Colors and styles | `src/styles/global.css` |

## Common tasks

**Add an event**: all events appear on the one `/events` page. Create `src/content/events/<year>-<short-name>.md`:

```md
---
order: 5
title: 2027 TAC Scholarship Breakfast
year: 2027
date: January 30, 2027
time: 9am-12pm
location: Colley Senior Center, Troy, AL
upcoming: true
cover: /images/events/2027-tac-scholarship-breakfast/cover.jpg
gallery: 2027-tac-scholarship-breakfast
links:
  - label: Scholarship Application
    url: https://...
---

Description of the event in plain Markdown.
```

`order` sets the position on the Events page (lower numbers show higher up; existing events use 10, 20, 30...).
After the event, set `upcoming: false` (or remove the line) and drop photos into
`public/images/events/<gallery>/`. Every image in that folder appears in the gallery, sorted by filename.
Files named `cover.*` are used as the flyer for upcoming events and are not repeated in the gallery.

**Turn off the scholarship pop-up**: set `popup.enabled` to `false` in `src/data/site.json`.

**Change an officer**: edit the `name`, `role` and `photo` in `src/data/leadership.json`.
Put the photo at `public/images/people/<first-last>.jpg`. If the photo file is missing, initials are shown.

**Add a page**: add `src/pages/<name>.astro` (copy `contact.astro` as a template) and add it to `nav` in `src/data/site.json`.

## Design

The design deliberately matches the original WordPress site (the audience includes older members): same menu, same page banners, same section order, large text. Keep changes consistent with it.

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
