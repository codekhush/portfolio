# Khushal Khode — Portfolio

Personal portfolio of Khushal Khode, AI Engineer (Python, LLM agents, RAG).
A fast, single-page site with a dark charcoal and orange design.

**Live:** _not deployed yet_

## Tech stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (subtle scroll reveals, disabled under `prefers-reduced-motion`)
- lucide-react icons, Poppins (headings) + Inter (body) via `next/font`
- No backend: all content lives in `src/data/portfolio.ts`

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

> The npm scripts call `node node_modules/next/dist/bin/next` directly because
> the parent folder name contains a `:` (`AI:ML`), which breaks npm's `PATH` lookup.

## Editing content

Everything shown on the page comes from **`src/data/portfolio.ts`**.

- **Add a project:** add an object to the `projects` array. The Projects section
  and its nav link appear automatically once at least one project is not `hidden`.
  - `featured: true` puts it first as a full-width card
  - `workProject: true` shows a "Work project" badge instead of a GitHub button
  - leave `github` / `demo` empty to hide those buttons
  - `hidden: true` keeps it in the file without showing it
- **Resume:** put the PDF at `public/Khushal-Khode-Resume.pdf`.
- **Hero photo:** put a portrait in `public/` (e.g. `public/khushal.jpg`) and set `profile.photo` to `"/khushal.jpg"`. Empty shows a "KK" monogram.
- **"What I do" cards / stats strip:** `services` and `about.stats`.
- **Site URL** (used for SEO, sitemap and social cards): `site.url`.

## Structure

```
src/
  app/         layout, page, globals.css, sitemap, robots, icon, OG/Twitter images
  components/  one file per section (Nav, Hero, About, Experience, Projects, ...)
  data/        portfolio.ts — all content
public/        resume PDF
```
