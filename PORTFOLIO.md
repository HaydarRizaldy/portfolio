# Portfolio — Development & Update Guide

Everything about the portfolio site in one place: what's on it, where each thing lives, how to change it, and the rules to follow.
Last updated: 2026-12-04 (commit `8918914`).

- **Live site:** https://haydarrizaldy.vercel.app
- **Repository:** `portfolio/` (pushed to GitHub `main`)
- **Deploy:** a push to `main` deploys to production on Vercel automatically (~30–60 s). No CLI deploy needed.

---

## 1. Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16.4.5 (App Router, `cacheComponents`, `partialPrefetching`), React 19.3, TypeScript 5 |
| Styling | Tailwind CSS v4 (via `@tailwindcss/turbopack`), design tokens in `src/app/globals.css` |
| Fonts | `next/font`: Inter (body), Space Grotesk (display), Fira Code (mono / typewriter) |
| Hosting | Vercel, git-connected |
| Dependencies | Only `next`, `react`, `react-dom` at runtime — no UI or animation libraries. Keep it that way unless a new one is clearly justified. |

### Commands

```bash
npm install
npm run dev      # http://localhost:3000 (hot reload)
npm run lint     # ESLint
npx tsc --noEmit # type-check
npm run build    # production build
PORT=3123 npm run start   # serve a production build on another port
```

Environment: `NEXT_PUBLIC_SITE_URL` (optional) overrides the canonical URL (default `https://haydarrizaldy.vercel.app`). `.env.local` only holds the Vercel CLI token and is git-ignored.

---

## 2. Pages

| Route | File | Content |
|---|---|---|
| `/` | `src/app/page.tsx` | Terminal greeting + typewriter → hero (headline "Make the data work.", intro, letterhead, availability, buttons, publication badge) with **Toolkit** logo panel → **Selected work** (first 3 projects) → **Where I've worked** (first 3 experience entries) → Contact card |
| `/about` | `src/app/about/page.tsx` | Page header "Experience & Education" → experience timeline → education → skills & certifications → "Want the full CV?" (Download CV / View in browser / LinkedIn) |
| `/projects` | `src/app/projects/page.tsx` | Page header "Projects & Case Studies" → all projects as equal-size cards (1 / 2 / 3 columns) |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Case study: hero → screenshots carousel or diagram → Challenge → Solution → How it works (internal tools) → Key capabilities → Impact (stats + caveats) → My contribution → Technical details |
| 404 | `src/app/not-found.tsx` | Custom not-found page |

SEO / metadata files: `layout.tsx` (site metadata, theme pre-paint script, JSON-LD), `opengraph-image.tsx` per route (generated social images), `sitemap.ts`, `robots.ts`, `manifest.webmanifest`, `icon.png`, `apple-icon.png`, `favicon.ico`.

---

## 3. Content — edit text here, not in components

All copy lives in `src/content/`. Most text updates only touch these files.

| File | What it holds |
|---|---|
| `profile.ts` | Name, positioning, letterhead, headline, intro, availability line, publication badge, greeting + typewriter lines (keep in sync with the GitHub profile README banner), **toolkit** list, email, LinkedIn, GitHub |
| `experience.ts` | Timeline entries: role, org, period, location, summary, highlights, tags. **First entry = current role**; the first 3 appear on the home page |
| `education.ts` | Telkom University (Informatics, 2019 – 2026); Multimedia University (exchange program — must stay labelled as exchange, not a degree) |
| `skills.ts` | Skill groups, certifications, languages |
| `projects.ts` | All case studies (see §4). **Array order = display order**; first 3 are featured on the home page |
| `technical-notes.ts` | "How it works" steps per internal tool, keyed by slug. Must only restate facts already in `projects.ts` |

### Current experience (newest first)

1. Data Engineer Intern — ALVA Digital Network (Oct 2026 – Present)
2. Data Analyst Intern — ALVA Digital Network (Jul 2026 – Oct 2026)
3. Data Analyst Intern — CIMB Niaga (Aug 2022 – Dec 2022)
4. Project-Based Intern, Data Science Virtual Internship — ID/X Partners (Jun – Jul 2022)
5. AI Mastery Program — Orbit Future Academy (Feb – Jul 2022)
6. Assistant Laboratory Coordinator — Telkom University AI Laboratory (Feb 2020 – Jan 2022)

---

## 4. Projects

| # | Slug | Title | Type | Visual |
|---|---|---|---|---|
| 1 | `unified-scraper` | Unified Social Media Scraper | Internal tool · sole developer · private repo | 3 screenshots (run, history, admin) |
| 2 | `yellow-cart-preview` | Yellow Cart Preview | Internal tool · sole developer · private repo | 3 screenshots (list, details, comments) |
| 3 | `insight-capture` | Insight Capture | Internal tool · sole developer · private repo | 2 screenshots (list, results) |
| 4 | `course-recommender` | Personalized Online Course Recommender | IEEE ICITISEE 2025 paper · first author | IEEE Xplore page screenshot (cropped) + DOI link |
| 5 | `credit-risk-prediction` | Credit Risk Prediction | ID/X Partners internship · public repo | Workflow diagram + GitHub link |

Excluded on purpose (for now): mal-covers, AnyCross automation, internal tools homepage.

### Adding a project

1. Add an entry to `projects` in `src/content/projects.ts` following the `Project` type: `slug`, `title`, `summary`, `role`, `cardLabel`, `statusLabel`, `accessLabel`, `tags`, `challenge`, `solution`, `capabilities` (4 is the norm), `impact`, `contribution`, `tech`, and optional `stats`, `link`, `authors`, `datePublished`, `repositoryNote`.
2. Visual — choose **one**:
   - `visuals`: real screenshots in `public/images/<slug>*.webp` with **exact pixel `width`/`height`**, descriptive `alt`, and a `caption` saying what was blurred. The first one is the card thumbnail; 2+ become a carousel.
   - `diagram`: `kind: "citation"` or `"workflow"` (with `steps`). Never use a fake screenshot.
3. For an internal tool, optionally add "How it works" steps in `technical-notes.ts` under the same slug.
4. Every `stats` item must restate an `impact` item; estimates carry a `caveat`.
5. Place it in the array where it should appear. The case-study page, OG image, sitemap and JSON-LD are generated automatically.

### Screenshots

- Convert to WebP (~1200–1600 px wide) into `public/images/`.
- **Blur before publishing:** employer logo/labels, account names, coworker names, client/campaign names, KOL names/handles, KOL insight numbers, post URLs, video frames.
- Never name the internal brand behind these tools or link internal URLs anywhere on the site.

---

## 5. Components (`src/components/`)

| Component | Purpose |
|---|---|
| `site-header.tsx` / `site-footer.tsx` | Nav (Home, About, Projects), logo mark, theme toggle, accent picker; footer links + year |
| `page-header.tsx` | Eyebrow + h1 + intro used by About and Projects |
| `container.tsx`, `button.tsx` | Layout width; primary/outline buttons (`size="sm"`) |
| `project-card.tsx` | Card used on Home and Projects (`showVisual`, `priority`, `headingLevel`) |
| `visual-gallery.tsx` | Screenshot carousel (buttons, dots, arrow keys, swipe) |
| `project-diagram.tsx` | Citation card / workflow diagram for projects without screenshots |
| `technical-notes.tsx` | "How it works" section |
| `timeline.tsx` | Vertical experience timeline (dots centred on the line; current role pulses) |
| `tool-logo.tsx` | Toolkit logos (Simple Icons paths), brand colour on hover, tooltip; labels shown on touch screens |
| `typewriter.tsx` | Cycling hero line (reduced-motion safe) |
| `credential-badge.tsx` | "First-author paper · IEEE ICITISEE 2025" pill linking to the DOI |
| `copy-email.tsx` | Copy-to-clipboard email button |
| `theme-toggle.tsx` | Light/dark toggle (follows OS until the visitor chooses) |
| `accent-picker.tsx` | Accent colour slider + presets (default hue 174, teal); saved in `localStorage` |
| `motion-effects.tsx` | Scroll fade-up reveal + card pointer spotlight (renders nothing) |
| `scroll-progress.tsx` | Thin progress bar at the top |
| `json-ld.tsx` + `src/lib/structured-data.ts` | Schema.org data (WebSite, Person, each project; paper lists all authors) |
| `src/lib/site.ts` | `siteUrl` and `pageMetadata()` helper for per-page title/description/canonical/OG |

---

## 6. Design system

- **Tokens** (`globals.css`): `--background`, `--surface`, `--ink`, `--muted`, `--line`, `--accent`, `--accent-soft`, `--card-glow`, available as Tailwind colours (`bg-surface`, `text-muted`, `border-line`, `text-accent`…). Dark theme overrides them under `[data-theme="dark"]`.
- **Accent:** `--accent-light/--accent-dark/--accent-soft-light/--accent-soft-dark` set by the accent picker; fallbacks are the original teal (`#0f766e` light, `#2dd4bf` dark). The pre-paint script in `layout.tsx` applies saved theme + accent before first paint (no flash).
- **Utilities:** `card-glow` (corner glow surface), `card-spotlight` (hover lift + glow following the pointer).
- **Type:** eyebrows are `text-xs font-semibold uppercase tracking-[0.22em] text-accent`; headings use `font-display`.
- **Motion:** fade-up on scroll (fades out again when scrolling up), headline words and toolkit tiles rise in, carousel slide direction, timeline line draws on scroll, theme crossfade. **Everything is disabled under `prefers-reduced-motion`.**
- **Print:** case studies print cleanly (chrome hidden, reveal content forced visible).

### Conventions that prevent bugs

- **Scroll reveal:** put `data-reveal-target="" suppressHydrationWarning` on the element (optionally `style={{ "--reveal-delay": "80ms" }}`). Never render `data-reveal` from JSX — only `motion-effects.tsx` writes it (otherwise you get a hydration mismatch).
- **Small phones:** the site must fit at 320 px wide. Inside grids use `min-w-0` (`*:min-w-0` on the grid) so long text wraps instead of overflowing; avoid `truncate` on content that sets a grid column's width.
- **Equal cards:** project grids use `grid auto-rows-fr`; cards must fill their cell height.
- **`localStorage`:** always wrap reads/writes in `try/catch`.
- **Per-page metadata:** use `pageMetadata({ title, description, path })` so each page gets its own canonical URL and social title.
- **Accessibility:** one visible `h1` per page, skip link, visible focus rings, semantic landmarks, meaningful `alt` text.

---

## 7. Content rules

- Never invent dates, roles, metrics, outcomes, technologies, or credentials. Unknowns stay out or are marked TODO and asked about.
- Copy for projects comes from each repo's README / verified facts only.
- Estimates are labelled as estimates (e.g. Unified Scraper "60 → 10 min" is an owner estimate, not a benchmark).
- Lark sign-in describes **access** ("whole team can sign in"), not usage numbers.
- Private repos are never linked; internal tools show `repositoryNote` instead.
- Keep site technologies (Next.js, Tailwind…) separate from project technologies.
- `AGENTS.md` and `PRD.md` (git-ignored, local) are the detailed product scope and rules.

---

## 8. Workflow

1. Discuss larger changes before building them.
2. Make the change, run `npm run lint` and `npx tsc --noEmit`.
3. Check locally at http://localhost:3000 — desktop, tablet and phone widths (including 320 px), light and dark.
4. Commit and push only when approved ("commit n push"). Push to `main` = live in about a minute.
5. Keep `README.md` in sync when projects change (its project table mirrors `projects.ts`).

---

## 9. Open items / ideas

- [x] **CV PDF** — `public/cv/Haydar-Rizaldy-CV.pdf`, exported from Canva; linked from the About page via `profile.cv`. To update: export the Canva CV as PDF and overwrite that file.
- [ ] Confirm exact ALVA Data Analyst → Data Engineer transition date.
- [ ] Button style decision (pending).
- [ ] Possible future projects: mal-covers, AnyCross automation, internal tools homepage (excluded for now; internal ones would need blurred screenshots).
- [ ] Usage numbers for the internal tools, if they ever become available and confirmed.
- [ ] Custom domain (set `NEXT_PUBLIC_SITE_URL` and add the domain in Vercel).
