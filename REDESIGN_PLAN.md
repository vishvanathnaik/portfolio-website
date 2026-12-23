# Redesign plan — vishvanathnaik.com

Branch: `redesign/editorial-platform` · Started 11 Dec 2026

## 1. Assessment of the existing site

### What exists

There are **two versions** of the site, and they differ:

| | GitHub `main` (this repo) | Live production site |
|---|---|---|
| Positioning | "I study customers, systems and markets…" — marketing/growth job-seeker portfolio | "Clearer markets. Stronger operations. Credible impact." — independent research & project support for startups/SMEs |
| Routes | `/`, `/about`, `/projects`, `/blog`, `/resume`, `/contact` | adds `/projects/last-mile-delivery`, `/projects/guyana-economic-transformation`, `/writing`, `/notes`, `/reading`, `/now`, `/mind-map`, services section with prices |
| Case studies | 3 "portfolio concept" cards, no detail pages | 2 complete case studies with evidence boundaries and downloadable files |

The live site was built from a source that is **not in GitHub and not in the local
`~/portfolio-website` folder** (both are identical to `main`). The redesign therefore
builds on `main` and **migrates the live site's content by hand** (case studies,
field notes, reading notes, now page, services). Downloadable case-study files
(Excel/Word/PowerPoint/PDF) were not available and need to be copied into
`public/files/` — see "Outstanding" in `IMPLEMENTATION_LOG.md`.

### Strengths to keep

- Systems-oriented, restrained visual language: hairline rules, mono eyebrows, no gradients.
- Honest evidence handling: "evidence boundary" disclaimers, synthetic data clearly labelled.
- Good accessibility basics: skip link, `aria-current`, reduced-motion support, focus styles.
- Clean, small codebase: App Router, typed data files, reusable components, no database.
- Digital-garden ideas on the live site (growth statuses, topic taxonomy, mind-map preview).

### Weaknesses

- Content lives in TypeScript files → publishing requires code edits.
- No article pages, no RSS, no OG images, no article structured data.
- Positioning is split between "job seeker", "consultant" and "writer".
- Sans-only typography doesn't carry long-form reading well.
- Google Fonts fetched at build time (breaks offline builds; self-hosting is cleaner for GDPR).
- No newsletter, no analytics, no legal pages (Impressum/Datenschutz are required in Germany once a newsletter and analytics exist).

## 2. Proposed direction

One personal platform, three layers that stay distinct but linked:

1. **Professional** — Work (case studies), About, Résumé, Services.
2. **Editorial** — Writing (essays), Newsletter (weekly, EN/DE), Reading.
3. **Garden & lab** — Field Notes (statuses: seedling → growing → evergreen), Systems Lab (technical builds, honest status labels).

Positioning line: *Exploring sustainability, technology and the systems that shape our world.*

## 3. Key decisions

| Decision | Choice | Why |
|---|---|---|
| Content format | Markdown files + YAML frontmatter in `content/` | Publish without code changes; no CMS or database to maintain. MDX can be added later without changing file layout. |
| Rendering | `unified` (remark → rehype) at build time | Static, fast, no client JS for articles. |
| Bilingual | One file per language, linked by `translationKey`; German routes under `/de/…` only when a German file exists | No empty translated pages; correct `hreflang` alternates. |
| Newsletter | Brevo via server route `/api/newsletter/subscribe`, double opt-in | API key never reaches the browser; consent recorded as contact attributes. |
| Analytics | GA4, loaded **only after consent** | German/EU consent rules. |
| Fonts (superseded, see DESIGN_SYSTEM.md) | Self-hosted via Fontsource: Newsreader (serif), IBM Plex Sans, IBM Plex Mono | Keeps Plex identity, adds an editorial serif, no third-party font requests. |
| Old URLs | Permanent redirects (`/projects` → `/work`, `/blog` & `/notes` etc.) | Keeps existing links and search equity. |
| Photography | Optional `image` field; typographic layouts work without photos | No stock photos invented; add own photography over time. |

## 4. Phases

1. Audit + planning docs ✅
2. Design system, layout, navigation
3. Content pipeline and content migration
4. Routes: home, work, writing, field notes, systems lab, reading, about, newsletter, now, résumé, contact, services, legal
5. Newsletter integration, analytics, SEO (RSS, sitemap, OG images, JSON-LD)
6. Testing: lint, typecheck, production build, route crawl, responsive screenshots
7. Documentation: deployment + publishing guide (`docs/PUBLISHING.md`)
