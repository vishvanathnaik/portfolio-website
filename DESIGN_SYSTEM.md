# Design system

Principles: editorial before decorative, hairlines before cards, type before images,
evidence before claims. Personal, not corporate.

## Colour

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F7F3EA` | warm ivory background |
| `paper-deep` | `#EEE8DB` | alternate section background |
| `ink` | `#23251F` | charcoal text |
| `muted` | `#5E625A` | secondary text (AA on paper) |
| `forest` | `#1F3D2B` | primary accent, links, dark sections |
| `forest-soft` | `#2E5440` | hover |
| `sage` | `#8A9A7B` | dividers, tags, statuses |
| `sage-light` | `#DCE3D3` | subtle fills |
| `clay` | `#9A5B34` | rare highlight (status "seedling", pull quotes) |
| `line` | `#DAD3C4` | hairlines |

Contrast: ink/paper 14:1, muted/paper 5.9:1, forest/paper 10.9:1, paper/forest 10.9:1.

## Typography

- **Headlines:** Newsreader (variable, optical size) — editorial serif.
- **Body/UI:** IBM Plex Sans — kept from the original site.
- **Labels, metadata, code:** IBM Plex Mono — the "systems" voice; typewriter feel.
- All self-hosted via Fontsource; no Google Fonts requests.

Scale (fluid): display `clamp(2.6rem, 6.5vw, 5.75rem)`, h1 `clamp(2.4rem, 5vw, 4.25rem)`,
h2 `clamp(1.75rem, 3vw, 2.5rem)`, body 1.0625rem/1.7, article body 1.1875rem/1.75 serif-free sans
(long-form uses Newsreader for headings only; body stays Plex for screen legibility).
Measure: 68ch for prose.

## Layout

- Container `min(100% - 2rem, 76rem)`; prose column 42rem.
- 12-column grid on desktop; content sits on a 3/9 or 4/8 split (label column + content column).
- Section rhythm: 6rem / 9rem vertical padding.
- Lists of items are rows separated by hairlines, not card grids.

## Components

`SiteHeader`, `SiteFooter`, `PageIntro`, `SectionLabel`, `EntryRow` (generic list row),
`StatusBadge`, `TagList`, `Prose`, `ArticleMeta`, `ShareLinks`, `References`,
`NewsletterSignup` (inline + full), `SearchableList`, `EvidenceBoundary`, `MetricRow`,
`WorkflowDiagram`, `ConsentBanner`, `Reveal`.

## Motion

Only `Reveal` (14px rise, 420ms, once) and link underline transitions. Respects
`prefers-reduced-motion`. No parallax, no scroll-jacking.

## Accessibility

Skip link; landmark roles; `aria-current` in nav; visible focus ring (forest, 2px, 4px offset);
form labels and error messages announced via `aria-live`; 44px tap targets; language
attribute set per page (`lang="de"` on German articles).
