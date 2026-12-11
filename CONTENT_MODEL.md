# Content model

All content is Markdown with YAML frontmatter in `content/`. Files whose name starts
with `_` are ignored (use for templates). Templates live in `content/_templates/`.

Statuses: `draft` (never built in production; visible in dev or with `SHOW_DRAFTS=1`),
`planned` (listed as "on the desk", no page), `published`.

## Writing — `content/writing/<slug>.md` (German: `<slug>.de.md`)

```yaml
title: "Required"
subtitle: "Optional standfirst"
slug: "optional — defaults to file name"
category: "Sustainability"          # one of the 10 categories
tags: ["circular economy", "industry"]
image: "/images/writing/x.jpg"       # optional
imageAlt: "Describe the image"
author: "Vishvanath Naik"            # default
lang: "en"                           # en | de
translationKey: "circular-steel"     # links EN/DE versions
date: "2026-12-11"
updated: "2026-12-20"                # optional
status: "published"                  # draft | planned | published
excerpt: "One or two sentences for lists and SEO fallback"
seoTitle: "Optional, ≤ 60 chars"
seoDescription: "Optional, ≤ 155 chars"
canonical: "optional absolute URL if first published elsewhere"
references:
  - title: "Source title"
    url: "https://…"
    publisher: "Publisher"
    year: 2025
related: ["other-slug"]              # optional; otherwise computed
newsletter: true                     # eligible for newsletter features
```

Reading time is computed from the body.

## Field notes — `content/notes/<slug>.md`

`title, type (note | observation | question | diagram), status (seedling | growing | evergreen),
topics[], date, updated?, excerpt, related?[]`

## Work — `content/work/<slug>.md`

`title, summary, kind (Case study | Experience | Research | Model), domains[], year, period?,
organisation?, role?, featured, order, status, evidence (one-line evidence boundary),
metrics?[{label, before?, after?, value, note?}], tools[], decision?, files?[{label, href, format}]`

Body sections use H2s in this order where known: Problem · Context · Approach · Tools ·
Implementation · Results · Lessons learned. Unknown sections are omitted, never invented.

## Systems Lab — `content/lab/<slug>.md`

`title, summary, labStatus (planned | in-development | shipped), stack[], workflow?[{step, detail}],
repo?, date, evidenceNote`

## Reading — `content/reading/<slug>.md`

`title, author, kind (Book | Paper | Article | Report), status (seedling | growing | evergreen | queued),
question?, url?, year?, topics[]`

## Newsletter issues — `content/newsletter/<slug>.md`

`title, issue (number), date, lang, status, intro, features: [writing slugs], notes: [note slugs]`

The issue page renders `intro` + body + cards for the referenced articles and notes —
articles are written once and reused.
