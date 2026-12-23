# Implementation log

## 23 Dec 2026: redesign around operations work, synced to the December 2026 master CV

- New design system (see `DESIGN_SYSTEM.md`), new home page, résumé, about and navigation. All URLs unchanged.
- CV sync: Rupeek is Jun 2022 to Jun 2024 and 15 to 25 customers per branch (was Jul 2022 to Jan 2024 and 12 to 18). Added GLS, Karls Erdbeeren, the relocation break, training and the Minor in Management. `public/resume.pdf` replaced.
- Inventory model case study renamed and extended to match the CV; its URL is the same.
- Systems Lab: added AI workflow automation; the newsletter pipeline is no longer "planned".
- Removed framer-motion, IBM Plex and the scroll animations.

## 14 Dec 2026 — merged with the 11 Dec "The World We Build" commit and published

- `main` had moved on (c10b5bd: first essay, Newsletter Issue 1, publication name, six SVG illustrations). Merged it into this design instead of overwriting it.
- Essay → `content/writing/the-world-we-build.md`; Issue 1 → `content/newsletter/issue-1-there-is-no-such-place-as-away.md` (text unchanged).
- `[[illustration-id|caption]]` markers now render the original SVGs (`components/rich-body.tsx`, `components/illustrations.tsx`).
- Newsletter name set to **The World We Build**, with the five-part issue format on /newsletter.
- `/essays` and `/essays/:slug` redirect to `/writing`.
- Until Brevo is configured, the signup form offers the email (mailto) signup as a fallback.

## 11 Dec 2026 — branch `redesign/editorial-platform`

### Done

- **Audit.** Repo `main` and the local `~/portfolio-website` folder are identical, and both are older than the live site. Live content (2 full case studies, field notes, reading, now, services, mind-map taxonomy) was migrated by hand from the public pages.
- **Design system.** Ivory/forest/charcoal/sage/clay palette; Newsreader serif + IBM Plex Sans/Mono, self-hosted via Fontsource (also fixes builds that can't reach Google Fonts).
- **Content pipeline.** `lib/content.ts` reads Markdown + frontmatter from `content/`; statuses `draft` / `planned` / `published`; computed reading time and related articles; EN/DE linking via `translationKey`.
- **Routes.** Home, Work (+9 entries), Writing (search, category filter, category pages, article pages, `/de/` articles), Field Notes (topic + growth filters), Systems Lab (5 entries, honest status), Reading, About, Now, Résumé, Contact, Services, Newsletter (landing, archive, issue pages, confirm), Impressum, Privacy, 404.
- **Work published** (per request): Last-Mile Delivery, Guyana, Wolt peak-hour picking, Rupeek branch expansion, Outlet footwear inventory model, Marketplace operations, Dime Klear research, celebrity-endorsement research, ANN reactor control. Only facts already stated by Vishvanath or on the live site; unknown sections omitted.
- **Newsletter.** `/api/newsletter/subscribe` → Brevo double opt-in; consent attributes; honeypot; rate limit; language preference (EN / DE / both); clear 503 when not configured.
- **Analytics.** GA4 loads only after consent; events for signup, read depth and sharing; cookie-settings link to withdraw consent.
- **SEO.** Per-page metadata and canonicals, `hreflang` alternates only where translations exist, Person / BlogPosting / CreativeWork JSON-LD, generated Open Graph images (site, essays, case studies), RSS (`/rss.xml`), sitemap, robots (previews are noindex), permanent redirects from old URLs.
- **Docs.** `REDESIGN_PLAN.md`, `INFORMATION_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `CONTENT_MODEL.md`, `docs/PUBLISHING.md`, `docs/DEPLOYMENT.md`, content templates in `content/_templates/`.

### Tests performed

- `pnpm lint`, `pnpm typecheck`, `pnpm build` (production) — all pass.
- Build with `SHOW_DRAFTS=1` to exercise article, German article, category and issue templates.
- HTTP crawl of 43 routes: all 200, unknown path 404, 5 legacy redirects 308.
- API: invalid email → 400, missing consent → 400, honeypot → silent success, unconfigured Brevo → 503.
- Verified canonical + hreflang + BlogPosting JSON-LD on an article; RSS validates structurally; OG image renders 1200×630.
- Headless Chrome screenshots at 1440px and 390px for 8 key pages: no console errors, no horizontal overflow (after fixing a code-block overflow and a CSS-layer bug that hid button text).

### Outstanding (needs Vishvanath)

1. **Case-study files** — copy from the live site's source into `public/downloads/last-mile-delivery/` and `public/downloads/guyana-economic-transformation/` (file names are listed in each case study's frontmatter). Until then pages show "available on request".
2. **Impressum address** — `data/legal.ts`. Legally required before the newsletter and analytics go live.
3. **Brevo** — account, lists, DOI template, API key (see `docs/DEPLOYMENT.md`).
4. **GA4 ID / Search Console** verification.
5. **Résumé PDF** — `public/resume.pdf` is the old one; replace if outdated (Wolt end date, new projects).
6. **Review wording** of new case-study pages (Wolt, Rupeek, Outlet, Marketplace, ANN) — especially whether Wolt figures are fine to publish, and missing years for Marketplace and celebrity-endorsement research.
8. **Photography** — optional `image` field exists; no stock photos were added.
9. **Deploy decision** — confirm which repo/Vercel project serves the live domain before merging.

### Remaining features (next)

- First published essays and first German translation.
- Systems Lab: build the newsletter research pipeline and lead-scoring workflow, then document real results.
- Interactive field-notes map (the old /mind-map idea) once there are enough notes.
- MDX support if interactive components inside essays become necessary.
