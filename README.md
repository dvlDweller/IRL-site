# KARL.DEV

Single-page portfolio for **Karl Abraham M. Saboco**, Backend Developer. It presents two completed, publicly verifiable backend projects — **Craigslist Upgrade** (lead case study) and **Bomb Pass API** — with an About section, skills breakdown, and a verified GitHub contact channel.

## Stack

- Next.js 16 (App Router, Cache Components) with React 19 and TypeScript
- Tailwind CSS v4 via `@tailwindcss/turbopack` (no PostCSS config)
- `geist` for local Geist Sans / Geist Mono fonts
- `lucide-react` for decorative icons only

The page is fully static — all components are server components with no client-side JavaScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production preview:

```bash
npm run build
npm start
```

Checks:

```bash
npm run lint
npm run build
```

## Structure

```text
src/
  app/
    globals.css          # Design tokens, focus styles, skip link
    icon.svg             # Signal square favicon with K mark
    layout.tsx           # Fonts, metadata, viewport
    page.tsx             # Skip link, header, sections, footer
  components/
    layout/              # SiteHeader, SiteFooter
    sections/            # Hero, FeaturedProjects, About, Skills, Contact
  data/
    projects.ts          # Completed + planned project records
    site.ts              # Name, role, navigation, GitHub profile
    skills.ts            # Skill groups shown in the Skills section
```

## Content rules

- Only verified facts and links are rendered. There is no public email, social profile, demo URL, screenshot, location, or academic bio.
- `src/data/projects.ts` separates `completedProjects` from `plannedProjects`. Featured work renders only `completedProjects` filtered by `featured` and sorted with the lead project first. **AX1 Verdict Agent** stays in `plannedProjects` and is intentionally not rendered until there is public evidence for it.
- Contact links only to [github.com/dvlDweller](https://github.com/dvlDweller). Email and social links should be added to `src/data/site.ts` and the Contact section only once confirmed.
- Bomb Pass API links to its live Swagger UI (`https://bomb-pass-api-dvldweller-d9be.onrender.com/api/v1/docs/`) and repository. The docs note that Render's free tier can cold-start on first load.

All external links were verified reachable on 2026-12-18.

## Design and accessibility

The dark “Graphite / Signal” system is tokenized in `src/app/globals.css`:

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#0e100f` | Page background |
| `panel` | `#151816` | Cards and callouts |
| `panel-strong` | `#1c211d` | Hover row background |
| `line` / `line-strong` | `#2a302b` / `#3a423b` | Borders and dividers |
| `ink` / `muted` | `#f2f0e9` / `#a6ada3` | Primary / secondary text |
| `signal` / `signal-strong` | `#c8f169` / `#d7f78b` | Role line, primary CTA, focus rings |

Accessibility implementation:

- Skip link is the first tab stop and moves focus to the `<h1 id="main-content">`.
- One `h1`, sequential headings, `header` / `nav[aria-label="Primary"]` / `main` / `footer` landmarks.
- Visible `:focus-visible` rings (2px, 3px offset, chartreuse on dark surfaces, ink on signal controls); forced-colors fallback to `CanvasText`.
- All interactive targets are at least 44px tall; the inline nav fits without JavaScript down to 320px wide.
- Smooth scrolling is enabled only under `prefers-reduced-motion: no-preference`.
- External links open in a new tab with `rel="noopener noreferrer"` and an accessible “(opens in new tab)” cue; duplicate destinations are distinguished for screen readers by project name.
