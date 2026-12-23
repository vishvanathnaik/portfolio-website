# Design system

One idea runs through the site: find the constraint. The home page opens with a working
model of the Rupeek branch expansion, and amber always marks the step that sets the pace.

## Colour (tokens in `app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FFFFFF` | background |
| `paper-deep` | `#EEF3EF` | panels, alternate sections |
| `ink` | `#11211A` | text |
| `muted` | `#4F5D56` | secondary text |
| `forest` | `#0F4A35` | hero, footer, links, buttons, "after" bars |
| `forest-soft` | `#1B6449` | hover, panels on forest |
| `sage` / `sage-light` | `#7F9A8B` / `#D3E3D9` | "before" bars / text on forest |
| `amber` | `#FFB727` | the constraint only, never decoration |
| `clay` | `#8A5200` | amber's text-safe version on light backgrounds |
| `line` | `#D3DCD6` | hairlines |

## Typography

- **Archivo** (variable, with width axis) for headings, body and interface. `.font-display` is 110% wide, weight 640.
- **Newsreader** for the body of essays and newsletter issues only (`.essay`).
- Self-hosted through Fontsource. Labels are sentence case. No uppercase mono labels.

## Components

- `BranchModel`: the 3, 4 or 5 machine model on the home page and the Rupeek case study.
- `case-figures.tsx`: one small working model per main case study (picking, dock time, Guyana trigger). Every number is from the case study or stated as arithmetic.
- `CareerTimeline`: jobs to scale on one axis, from `data/experience.ts`.
- `ExperienceList`: work history with a filter by hiring area.
- `BeforeAfter` / `MetricGrid`: before and after bars on one scale.

## Motion

Only the branch model's blocks change colour when you change the number of machines.
No scroll animations. `prefers-reduced-motion` is respected.

## Updating the CV

Edit `data/experience.ts` (dates, bullets, skills, training) and replace `public/resume.pdf`.
The home timeline, About and Résumé pages all read from that file. Figures on case studies
live in `content/work/*.md`, and the three headline results in `app/page.tsx`.
