# Mobile-Friendly Polish

Goal: make the whole site feel designed for phones — no cramped header, no squeezed pills, comfortable tap targets, and readable typography at 390px width.

## Header
- Logo, identity switcher, theme toggle and menu button currently fight for space at 394px; the "Ravir Scott" pill wraps to two lines.
- Keep only the logo, theme toggle and menu button in the top bar on mobile.
- Move the identity switcher into the mobile menu panel as a full-width two-button toggle (single-line labels, `whitespace-nowrap`).
- Mobile menu links become a single full-width list with larger rows (min 44px tap height) instead of the 2-column grid.

## Hero
- Reduce mobile heading size (`text-4xl` on mobile, current `text-5xl` overflows), tighten tagline and role line.
- Portrait image moves above/below text with a capped height so it doesn't dominate the first screen.
- Action buttons become a two-per-row grid on mobile, full-width tappable, instead of free wrapping.

## Sections and cards
- Reduce section vertical padding on mobile (`py-14` instead of `py-20`) and side padding to `px-4`.
- Books / Music releases / Projects grids: 1 column on mobile, 2 at `sm`, 3 at `lg` (currently jump straight to 3 at `sm`, which squeezes them on small tablets).
- Song list rows: allow the title to wrap with `min-w-0`, keep the index and play icon `shrink-0`, show album on its own line at small widths.
- Profile / platform link cards: full width on mobile with truncation guards so long URLs and labels never overflow.
- Timeline: reduce left indent and let long milestone text wrap cleanly.
- Contact: form fields and submit button full width, single column below `sm`; info rows (Email / Location / Company) stack label above value so nothing is clipped.
- Footer: stacked, centered, wrap-safe.

## Global guards
- Apply the header-row pattern (`grid-cols-[minmax(0,1fr)_auto]` + `min-w-0` + `shrink-0`) to every row mixing text with fixed-size icons.
- Verify no horizontal scroll at 360px and 394px.
- Spotify embed height reduced on mobile so it doesn't push the page.

## Technical notes
Changes are Tailwind class adjustments in `src/components/site-header.tsx`, `site-footer.tsx`, `section.tsx`, and the section components (`hero`, `about`, `books`, `music`, `projects`, `profiles`, `timeline`, `contact`). No content, routing, or data changes. Verification with a headless browser at 360/394/768 widths checking `document.documentElement.scrollWidth === window.innerWidth`.
