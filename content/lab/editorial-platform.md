---
title: "This website: a one-person editorial platform"
summary: "The publishing system behind this site — Markdown content, bilingual articles, RSS, structured data and a consent-first newsletter signup connected to Brevo."
labStatus: "in-development"
stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Markdown (unified/remark)", "Brevo API", "GA4 (consent-gated)", "Vercel"]
repo: "https://github.com/vishvanathnaik/portfolio-website"
order: 1
date: "2026-12-11"
status: "published"
evidenceNote: "The code is public in the GitHub repository. The newsletter connection goes live once the Brevo account and its double opt-in template are set up."
workflow:
  - step: "Write"
    detail: "An article is a Markdown file with frontmatter: category, tags, language, references, status."
  - step: "Build"
    detail: "At build time the site parses content, computes reading time, related articles and German/English alternates."
  - step: "Publish"
    detail: "Pushing to GitHub deploys on Vercel; RSS, sitemap, Open Graph images and JSON-LD update automatically."
  - step: "Distribute"
    detail: "Newsletter issues reference articles by slug, so nothing is written twice. Signups go through a server route to Brevo with double opt-in."
  - step: "Measure"
    detail: "Newsletter signups, article reading depth and categories are tracked as GA4 events — only after the reader consents."
---

## Why build it this way

One person has to be able to run this for years. So: no database, no admin panel, no paid CMS. Content is plain text in version control, which means every change has a history and nothing is locked into a platform.

## Architecture

```text
content/*.md ──► build (Next.js) ──► static pages, RSS, sitemap, OG images
                                   └─► /api/newsletter/subscribe ──► Brevo (double opt-in)
browser ──(after consent)──► GA4 events: signup, read depth, category
```

## What's done and what isn't

Done: the content pipeline, bilingual routing, article pages, search and filters, RSS, sitemap, structured data and the newsletter signup endpoint.

Not done yet: connecting a live Brevo list, sending the first issue and publishing the first German translation.
