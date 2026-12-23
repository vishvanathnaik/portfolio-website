---
title: "Sustainability newsletter research pipeline"
summary: "A weekly pipeline that collects and sorts sustainability research, drafts summaries in English and German, and waits for a human editor before anything goes out."
labStatus: "in-development"
stack: ["Python", "SQLite", "RSS", "Claude", "Brevo"]
order: 1
date: "2026-12-11"
updated: "2026-12-23"
status: "published"
evidenceNote: "Built and running weekly since 15 December 2026. The first run shortlisted 19 of 78 collected items. There are no reader or open-rate results yet."
workflow:
  - step: "Collect"
    detail: "Pull new items from a curated list of research and news feeds."
  - step: "Classify"
    detail: "AI tags each item by theme and scores how relevant it is."
  - step: "Review"
    detail: "I go through the shortlist and pick what's worth a reader's time."
  - step: "Draft"
    detail: "Summaries are drafted in English and German for the items I picked."
  - step: "Assemble"
    detail: "My essay goes first and the research digest below it, in both languages."
  - step: "Send"
    detail: "Brevo sends it to confirmed subscribers, after I approve."
---

## Why it works this way

The newsletter should stay human-edited. Automation does the collecting and sorting, so the time goes into judgment and writing.

Every item keeps a status in a small database, so nothing shows up twice and I can see why something was left out.

## Status

The weekly research run, the review sheet and the bilingual email build all work. The sign-up form is live. Next comes sending regularly and learning what readers actually open.
