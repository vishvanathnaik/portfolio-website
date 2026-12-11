# Information architecture

## Primary navigation

Home · Work · Writing · Field Notes · Systems Lab · Reading · About · Newsletter

(Home is the wordmark; "Newsletter" is styled as the call to action.)

## Routes

| Route | Purpose | Source |
|---|---|---|
| `/` | Editorial home: positioning, exploring now, featured writing, selected work, field notes, newsletter, links | composed |
| `/work` | Professional case studies, filterable by domain | `content/work/*.md` |
| `/work/[slug]` | Case study: problem, context, approach, tools, implementation, results, lessons, evidence boundary | `content/work/` |
| `/services` | Fixed-scope offers (migrated from live site) | `data/services.ts` |
| `/writing` | Long-form essays: search, category filter, "on the desk" list of planned essays | `content/writing/*.md` |
| `/writing/[slug]` | Article: reading time, date, references, related, share, JSON-LD | `content/writing/` |
| `/writing/category/[category]` | Indexable category pages | derived |
| `/de/writing/[slug]` | German article (only generated when a German file exists) | `content/writing/*.de.md` |
| `/field-notes` | Digital garden, filter by topic and status | `content/notes/*.md` |
| `/field-notes/[slug]` | Note | `content/notes/` |
| `/systems-lab` | Technical experiments with honest status (planned / in development / shipped) | `content/lab/*.md` |
| `/systems-lab/[slug]` | Architecture, workflow, tools, evidence | `content/lab/` |
| `/reading` | Books, papers, articles with reading questions | `content/reading/*.md` |
| `/about` | Professional + intellectual story | page |
| `/now` | What I'm doing now (migrated) | page |
| `/resume` | Résumé overview + PDF | page |
| `/contact` | Contact links | page |
| `/newsletter` | Landing page, signup with language preference, archive | `content/newsletter/*.md` |
| `/newsletter/[slug]` | Issue page (links to the articles it features) | `content/newsletter/` |
| `/newsletter/confirm` | "Check your inbox" / confirmed states | page |
| `/impressum`, `/privacy` | Legal (German requirements) | page |
| `/rss.xml` | Writing + field notes feed | derived |
| `/sitemap.xml`, `/robots.txt` | SEO | derived |

## Redirects (permanent)

`/projects` → `/work` · `/projects/:slug` → `/work/:slug` · `/blog` → `/writing` ·
`/notes` → `/field-notes` · `/mind-map` → `/field-notes`

Slug change: `guyana-economic-transformation` kept; `last-mile-delivery` kept.

## Taxonomy

- **Writing categories:** Sustainability, Climate Innovation, Economics, Circular Economy, Technology, Mindfulness, Philosophy, Psychology, Conscious Living, Society and Cities.
- **Field-note topics** (from the live mind map): Systems, Operations, Markets, Energy, People — plus Sustainability and Mind.
- **Garden statuses:** Seedling, Growing, Evergreen.
- **Work domains:** Operations, Program Management, Market Research, Strategy, Analytics, AI Automation, Marketing, Sustainability, Engineering.
- **Lab status:** Planned, In development, Shipped.

## Linking rules

- Articles link to related articles (same category/tags, or explicit `related`).
- Newsletter issues reference articles by slug — no duplicated text.
- Lab projects link to their write-ups; case studies link to related notes.
- Every page footer carries newsletter + professional links.
