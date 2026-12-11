# Deployment

The site is a Next.js 16 app on Vercel. Pages are statically generated; the only server code is `/api/newsletter/subscribe`.

## Preview → production

1. Push the branch `redesign/editorial-platform`. Vercel builds a **preview URL** automatically, and previews tell search engines not to index (`robots.ts`).
2. Review the preview on desktop and phone.
3. Copy the case-study files into `public/downloads/…` (see Outstanding in `IMPLEMENTATION_LOG.md`).
4. Fill in the Impressum address in `data/legal.ts`.
5. Merge into `main` → Vercel deploys to production.

**Important:** the current live site was not built from this repo's `main`. Merging this branch and deploying from this repo replaces it. Confirm in Vercel which project and repo serve `vishvanathnaik.com` before merging.

## Environment variables (Vercel → Project → Settings → Environment Variables)

See `.env.example`. None are required for the site to build. Without Brevo variables, the signup form answers "not open yet". Without a GA ID, no analytics and no consent banner.

## Brevo setup

1. Create two contact lists: "Newsletter EN" and "Newsletter DE". Put their IDs in `BREVO_LIST_ID_EN` / `BREVO_LIST_ID_DE`.
2. Contacts → Settings → Contact attributes: add `LANGUAGE` (text), `CONSENT_AT` (date or text), `CONSENT_SOURCE` (text), `CONSENT_TEXT_VERSION` (text). `FIRSTNAME` already exists.
3. Templates → create a **double opt-in** template with the `{{ doubleoptin }}` confirmation link. Put its ID in `BREVO_DOI_TEMPLATE_ID`.
4. SMTP & API → create an API key and put it in `BREVO_API_KEY` (server-only).
5. Every campaign footer must include Brevo's unsubscribe and update-profile links. Brevo handles both.

## Google Analytics 4 & Search Console

- GA4: create a web data stream and set `NEXT_PUBLIC_GA_ID`. Events sent after consent: `page_view`, `newsletter_signup` (source, language), `article_read_depth` (slug, category, percent), `share` (method). Mark `newsletter_signup` as a key event.
- Search Console: add the domain property (DNS verification is simplest) or set `NEXT_PUBLIC_GSC_VERIFICATION`, then submit `https://vishvanathnaik.com/sitemap.xml`.
