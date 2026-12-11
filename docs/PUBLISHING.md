# Publishing guide

Everything you publish is a Markdown file in `content/`. No code changes needed.

## Publish an essay

1. Copy a template from `content/_templates/` (research essay, sustainability article or personal reflection) to `content/writing/<slug>.md`. The file name becomes the URL: `/writing/<slug>`.
2. Fill in the frontmatter. Required: `title`, `category`, `date`, `excerpt`, `status`.
3. Write the body in Markdown. Use `##` for sections; three or more create a table of contents.
4. Add sources under `references:`. They render as a numbered list.
5. Preview locally with `pnpm dev`. Drafts (`status: "draft"`) are visible in dev only.
6. Set `status: "published"`, then commit and push. Vercel deploys, and the RSS feed, sitemap and share image update automatically.

`status: "planned"` lists the piece under "On the desk" on /writing without a page.

## Add a German version

Create `content/writing/<slug>.de.md` with `lang: "de"` and the **same** `translationKey` as the English file. The German page appears at `/de/writing/<slug>`, and both pages link to each other with `hreflang`. No German file → no German page.

## Field note, reading note, case study, lab entry

| What | Folder | Template |
|---|---|---|
| Field note | `content/notes/` | `field-note.md` |
| Book/paper | `content/reading/` | `book-note.md` |
| Case study | `content/work/` | `case-study.md` |
| Systems Lab | `content/lab/` | copy an existing entry |

Case-study downloads go in `public/downloads/<slug>/` and are listed under `files:`. A file link appears only if the file exists.

Garden statuses: `seedling` → `growing` → `evergreen`. Update `updated:` when you tend a note.

## Newsletter issue

1. Write the article(s) first as normal.
2. Create `content/newsletter/issue-NNN.md` from `newsletter-issue.md`. List article slugs under `features:` and note slugs under `notes:`. The issue page pulls them in, so nothing is written twice.
3. Build and send the email in Brevo (link to the issue page). Publish the issue file once it's sent.

Never send a campaign from code. Sending stays a manual step in Brevo.

## Update the Now page

Edit `app/now/page.tsx`: the `updated` string and the list.

## Before every push

```bash
pnpm lint && pnpm typecheck && pnpm build
```
