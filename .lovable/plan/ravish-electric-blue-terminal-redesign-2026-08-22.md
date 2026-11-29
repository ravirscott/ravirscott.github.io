# RAVISH — Electric Blue Terminal Redesign

A full visual redesign inspired by the Hermes CLI skin system and the Nous Research blue aesthetic: a saturated electric-blue field, off-white halftone artwork, monospace terminal typography, and a bento-grid home page. Content, routes, and SEO stay exactly as they are — only the visual layer changes.

## Direction

- **Palette (locked):** electric blue `#1414F0` as the page field, deep blue `#0A0A8C` for panels and depth, near-white `#F4F4FF` for text and art, cool gray `#C9D1D9` for muted text. Success/error/warn accents borrowed from the skin spec (`#4caf50`, `#ef5350`, `#ffa726`) for form states only.
- **Typography (locked):** JetBrains Mono for headings, labels, eyebrows, nav, stats, and buttons — uppercase with wide letter-spacing, like the CLI. Work Sans for body copy. Hindi keeps the existing clean Devanagari pair (Tiro Devanagari Hindi / Mukta) so Hindi text stays readable.
- **Character:** flat, hard-edged, screen-printed. Thin 1px borders instead of glow, square-ish corners, no soft shadows, no glassmorphism. Motion becomes crisper — short fades and step-like reveals rather than floaty drifts.

## Theming

- Rewrite the token block in `src/styles.css`: electric blue background, deep blue cards, near-white foreground, off-white primary on blue (inverted from today's amber-on-dark).
- Light mode becomes the inverse pairing — near-white field with electric blue ink and borders — so the existing theme toggle keeps working.
- Replace `glass`, `spotlight`, `veil`, `glow-hover` utilities with flat equivalents: `panel` (deep blue with hairline border), `rule` (1px divider), `halftone` (dot-screen texture overlay), and a `lift` hover that shifts border color and translates 2px instead of glowing.
- Add a terminal-style eyebrow treatment (`// SECTION`, `#1`, `#2` numbering) reused by every section heading.

## Home page — bento grid

Rebuild `src/routes/index.tsx` composition around a bento layout while keeping every existing section's data:

```text
┌─────────────────────────────┬───────────────┐
│ HERO  RAVISH / RAVIR SCOTT  │  portrait     │
│ roles · location · CTAs     │  (halftone)   │
├───────────────┬─────────────┴───────────────┤
│ ABOUT (2 col) │ STATS  9+ 5+ 90+ 11+ 25+ 90K│
├───────────────┼───────────────┬─────────────┤
│ SKILLS chips  │ MUSIC tracks  │ BOOKS 5      │
├───────────────┴───────────────┼─────────────┤
│ PROJECTS (4 tiles, mixed size)│ TIMELINE     │
├───────────────────────────────┴─────────────┤
│ PROFILES grouped link grid                  │
├─────────────────────────────────────────────┤
│ CONTACT form + details                      │
└─────────────────────────────────────────────┘
```

Every tile is a bordered panel with a mono label in its top-left corner. On mobile the grid collapses to a single column in the same order — no horizontal overflow at 360px.

## Components restyled

- **Header:** keeps logo-left / nav-center / switcher+theme-right on desktop and the mobile menu. Restyled to mono uppercase links, a hairline bottom rule, and a square-cornered identity toggle that reads like a CLI segmented control.
- **Hero:** oversized mono wordmark with wide tracking, roles line as `ARTIST | DEVELOPER | AUTHOR`, portrait framed in a hairline box with a halftone/duotone blue treatment applied via CSS filters over the existing image.
- **Sections** (about, skills, projects, books, music, profiles, timeline, stats, contact): converted to bento tiles, mono labels, flat borders, blue-on-blue hierarchy. Buttons become square outlined mono pills; the primary CTA is near-white on blue.
- **Footer:** mono wordmark, hairline top rule, single centered column.
- **Sub-routes** (`/projects`, `/books`, `/music`, `/profiles`, `/contact`) plus 404 and error screens inherit the same panel/label system.

## Out of scope

No content, copy, link, stat, or SEO changes. No new routes. Existing generated images are reused with a color treatment rather than regenerated.

## Technical notes

- Fonts load via `<link>` tags in `src/routes/__root.tsx` (JetBrains Mono + Work Sans added, existing Devanagari links kept); families declared in `@theme` in `src/styles.css`.
- Tokens defined as `oklch` in `:root` / `.light` and mapped through `@theme inline`; no hardcoded color utilities in components.
- Halftone texture implemented as a CSS `@utility` using a repeating radial-gradient — no new image assets.
- Verification with Playwright at 360px, 768px, and 1280px to confirm no overflow and that both identity modes and both themes render correctly.
