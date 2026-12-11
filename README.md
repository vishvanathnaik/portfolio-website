# Vishvanath Naik — Portfolio website

Personal editorial platform: case studies, essays, field notes, a systems lab and a bilingual newsletter. Content lives in Markdown; no database.

## Technology

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion for restrained reveal transitions
- Self-hosted fonts (Fontsource): Newsreader, IBM Plex Sans, IBM Plex Mono
- Markdown content via unified/remark
- Vercel-ready deployment configuration

## Local development

Requirements: Node.js 20.9 or newer and pnpm 11.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Before publishing changes:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Project structure

```text
app/          Routes, metadata, RSS, sitemap, OG images, newsletter API
components/   Header, footer, list rows, filters, article view, newsletter form, analytics
content/      All writing, notes, case studies, lab entries, reading, newsletter issues (Markdown)
content/_templates/  Copy-and-fill templates
data/         Site config, experience, legal details
lib/          Content loader, Markdown renderer, OG image helper
docs/         PUBLISHING.md and DEPLOYMENT.md
```

Planning docs: `REDESIGN_PLAN.md`, `INFORMATION_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `CONTENT_MODEL.md`, `IMPLEMENTATION_LOG.md`.

## Publishing

See [`docs/PUBLISHING.md`](docs/PUBLISHING.md). In short: add a Markdown file to `content/`, set `status: "published"`, push.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import `portfolio-website`.
3. Keep the detected Next.js settings and deploy. Environment variables are optional — see `.env.example` and `docs/DEPLOYMENT.md`.
4. In **Project Settings → Domains**, add `vishvanathnaik.com` and `www.vishvanathnaik.com`.
5. Make the root domain canonical and configure `www` to redirect to it.
6. Add only the DNS records Vercel displays for the project; verify them before changing Porkbun DNS.

Typical Vercel records are an `A` record for `@` pointing to `76.76.21.21` and a `CNAME` for `www` pointing to `cname.vercel-dns.com`, but Vercel may issue project-specific values. The dashboard values are authoritative.

## Outstanding

See `IMPLEMENTATION_LOG.md`.
