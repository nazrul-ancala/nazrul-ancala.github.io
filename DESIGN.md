# DESIGN.md

Portfolio of Nazrul Aizad, a Laravel PHP developer in Malaysia. The site shows three finished Laravel projects to potential employers and clients. It is a single-page React app with a detail page per project.

Visual system: **Contra style reference** (editorial portfolio wall on white). Light theme, near-black ink, one charcoal action color, vivid accent colors only as card fills. The previous teal design is backed up in `D:\project_personal\myPortfolio-backup-teal`.

## Audience and tone

- Readers: recruiters, hiring managers, and small-business clients who want to see real work.
- Voice: plain, first person, specific. Say what was built, with which stack, and what it did.
- No invented numbers, testimonials, or client logos. Every claim must be something the user can back up.
- Sentence case for headings, buttons, and links. Buttons say what happens ("Send message", "See projects").

## How the Contra spec maps to this site

| Contra | This portfolio |
|---|---|
| Hero gradient wash, centered headline | Hero: name at 58px, role, tagline, two buttons |
| 4-column Trending Topic cards in the hero | Skill groups (Backend, Data, Frontend, Tooling) as accent cards, `src/data/skills.js` |
| Section Header (title left, description, link right) | `Section.jsx`. Experience uses the right link for "Download resume" |
| Project Showcase Card | `ProjectCard.jsx`, 3-column grid on the Mist band |
| Segmented switcher, search bar, category tabs | Not used |
| GT Standard M / L (paid) | Inter (M, body and UI) and Newsreader (L, headings from 19px up) |

## Color

Defined in `src/index.css` under `@theme`. Do not add a `tailwind.config.js`.

| Token | Value | Role |
|---|---|---|
| `ink` | `#14171f` | Primary text, headings, dark cards, footer |
| `paper` | `#ffffff` | Canvas and card surface |
| `mist` | `#f5f6f9` | Secondary band (Projects), input fill, tag chips |
| `hairline` | `#e5e7eb` | Borders and dividers |
| `slate` | `#677084` | Secondary text, placeholders |
| `fog` | `#9ba2b0` | Disabled text only. Too light for placeholders on Mist |
| `graphite` | `#373f51` | Body text on white, "View more" style links |
| `charcoal` | `#222834` | The only filled action color (primary buttons) |
| `iris` `orchid` `wine` `coral` `lime` | `#6a57e3` `#cd74dd` `#45192f` `#ff5a5e` `#f0fb96` | Card fills only. Never on text, icons, or borders |
| `lilac` `pearl` `deep-ink` | `#ddd8ff` `#d0d4dc` `#050505` | Reserved, not in use yet |

Hero wash: `.hero-wash` in `index.css`. Hero only, never a card or section.

Text on accent fills: white on `iris`, `wine`, `ink`. `ink` text on `orchid`, `coral`, `lime` (white fails AA there). See `tones` in `src/data/skills.js`.

## Type

- Headings and display: Newsreader (`font-heading`), weight 500, tight tracking.
- Body and UI: Inter (`font-body`), 15px base, -0.01em tracking.
- Scale (tokens in `index.css`): `text-caption` 12, `text-body-sm` 14, `text-body-lg` 16, `text-subheading` 19, `text-heading-sm` 23, `text-display` 58.
- Display (58px, 2.75rem on phones) is for the hero name and the project detail title only.
- Never use the heading font below 19px.

## Layout

- Content width `max-w-page` (1200px), horizontal padding `px-6`.
- Sections: `py-16`, header then 24px gap then content. Left-aligned. Only the hero is centered.
- Bands: Paper by default, Mist for Projects. No other grays.
- Mobile first. Check every section at phone width.

## Shape and elevation

- Cards 4px (`rounded-card`), inputs 10px (`rounded-input`), nav 16px, buttons 24px (`rounded-button`), tags 32px (`rounded-tag`). No other radii.
- Buttons carry `shadow-button` (two-layer charcoal). Sticky nav gets `shadow-nav` once scrolled. No colored shadows, glows, or gradients on components.
- No photo of the owner on the site.

## Motion

- One moment: the hero name rises out of a clipped line on load (`.rise`, `.settle`).
- No scroll reveals. Content must be visible without JS.
- Respect `prefers-reduced-motion`.

## Components

- Primary button: `charcoal` fill, white text, 24px radius, `shadow-button`. Hover `ink`.
- Ghost button: Paper fill, 1px hairline border, ink text. Hover border `ink`.
- Skill card (hero): rotating fill from the deck, 4px radius, 180px tall. Never two vivid fills side by side (current order: iris, ink, orchid, wine).
- Project card: full-bleed thumbnail, then name, one-line description, stack as pill chips, text links. Without a screenshot the thumbnail becomes a flat accent card with the project name (`ProjectShot.jsx`).
- Inputs: Mist fill, 10px radius, hairline border, border turns `ink` on focus. Label above in 12px slate.
- Footer: `ink` band.

## Do's and don'ts

- Do keep `charcoal` as the only filled action. Do keep accent colors to card fills.
- Do not add radii outside the five above. Do not center body text outside the hero.
- Do not stack two dark cards next to each other without a white row between them.

## Project detail page

Order: header and hero image, description and features, How it works, Screenshots, Decisions with Limits and next steps, previous and next links.

- Optional data fields in `src/data/projects.js`: `flows` (title, steps with who and label, note), `decisions` (title, text), `nextSteps` (list of strings). A section renders only when its field exists.
- Every sentence must be checkable in the project's repo or docs. Limits are stated plainly; security weaknesses stay in general wording ("hardening needed before real use").
- `Flow.jsx` draws a step sequence: 4px boxes on Mist with hairline borders, a chevron between steps from `md` up, a vertical list on phones.

## Still needed from the owner

- [x] Project one (UnitCare): real text, role, GitHub link and screenshots in `public/images/project-1-*.jpg`.
- [x] Project two (Restaurant Management System): real text, role, GitHub link and screenshots in `public/images/project-2-*.jpg`.
- [ ] Project three: real title, description, features, and screenshots. Current text is placeholder.
- [x] Experience, education, skills and About text come from the resume. `public/resume.pdf` is the same file. Update both when the resume changes.
- [x] Contact GitHub link is `github.com/nazrul-ancala`, the account that holds both project repos. No LinkedIn link until there is a real URL.
- [ ] The resume says `github: mnazrulaizad`, which does not exist on GitHub (404). Fix the resume, then replace `public/resume.pdf`.
- [ ] Contact form sends nothing yet. It shows "Message received" without delivering. Wire Formspree (see comment in `Contact.jsx`) or change the success copy.
