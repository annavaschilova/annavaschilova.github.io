# Anna Vashchilova — Personal Landing Page

A fast, static personal landing page built with [Astro](https://astro.build) and
[Tailwind CSS v4](https://tailwindcss.com). Editorial design: Newsreader serif
headlines, JetBrains Mono labels, Inter body, indigo accent.

## Commands

```bash
npm install      # install dependencies
npm run dev      # local dev server → http://localhost:4321
npm run build    # static production build → ./dist
npm run preview  # serve the production build locally
```

## Editing your content

All content lives in **`src/data/`** — edit these files, no markup changes needed:

| File                       | What it controls                                            |
| -------------------------- | ----------------------------------------------------------- |
| `src/data/profile.ts`      | Name, role, hero headline, stats, email, social links       |
| `src/data/skills.ts`       | Skill groups (Core Stack, Architecture, APIs & Data, …)     |
| `src/data/experience.ts`   | Work history timeline                                        |
| `src/data/work.ts`         | Selected work / project cards (add `link` and `image`)      |
| `src/data/testimonials.ts` | Testimonials — **currently placeholders, replace with real**|

### Still to add (placeholders in place)

- **Portrait photo** — drop an image in `public/` and set it in `src/components/Hero.astro`
  (replace the placeholder `<div>` with an `<img>` or a background image).
- **Project previews** — add images to `public/work/` and set `image:` on items in `work.ts`.
- **Testimonials** — replace the placeholder quotes/names in `testimonials.ts`
  (LinkedIn recommendations work great).
- **Resume** — drop `resume.pdf` into `public/` (the "Resume" link points to `/resume.pdf`).
- **Domain** — update `site` in `astro.config.mjs` to your real domain (used for
  canonical + Open Graph URLs).
- **OG image** — `public/og-image.png` is generated; regenerate or replace if you
  change the headline.

## Project structure

```
src/
├── data/         # ← edit these: your content
├── components/   # one .astro file per section (Nav, Hero, Skills, …)
├── layouts/      # BaseLayout.astro: <head>, SEO/OG meta, fonts
├── styles/       # global.css: Tailwind import + design tokens (@theme)
└── pages/
    └── index.astro   # assembles the sections in order
public/           # favicon, og-image, (add: portrait, resume.pdf, work images)
```

## Deploy

The site is fully static (`npm run build` → `dist/`), so it hosts anywhere:

- **Vercel / Netlify** — connect the repo (or drag the `dist/` folder). Build
  command `npm run build`, output dir `dist`. Custom domain + HTTPS automatic.
- **GitHub Pages** — push to GitHub and use the official
  [`withastro/action`](https://github.com/withastro/action) workflow. If serving
  from a subpath, also set `base` in `astro.config.mjs`.
- **Cloudflare Pages / any static host** — upload `dist/`.

Remember to set `site` in `astro.config.mjs` to your final URL before deploying.
