# Clean Devanagari font for all Hindi text

Right now Hindi text falls back to Kalam (handwritten) and Noto Serif Devanagari, so headings, taglines and body copy look inconsistent with the crisp, geometric Devanagari in your reference image. Goal: when the Hindi identity (रविश कश्यप) is active, every Hindi string renders in one clean Devanagari family.

## What changes

- Load Google's **Mukta** (geometric, matches the reference look) plus **Tiro Devanagari Hindi** for display/serif accents.
- Hindi mode uses Mukta for body/UI text and Tiro Devanagari Hindi for large headings; the handwritten Kalam look is dropped for Hindi.
- Applies everywhere Hindi appears: header nav and identity switcher, hero name/roles/tagline, section headings and eyebrows, about, skills, projects, books, music, profiles, timeline, contact form labels and footer.
- English text keeps its current Playfair / Cormorant / Caveat / Hind styling — nothing changes in English mode.

## Technical notes

- `src/routes/__root.tsx`: add `Mukta` and `Tiro+Devanagari+Hindi` to the existing Google Fonts `<link>` (keep current families for English).
- `src/styles.css`: point `--font-hi-display` at `"Tiro Devanagari Hindi", serif` and `--font-hi-serif`/a new `--font-hi-sans` at `"Mukta", sans-serif`. Add a scoped rule so `html[lang="hi"]` sets body font-family to the Hindi sans, and that Devanagari-tagged elements do not inherit `font-hand`/`font-display`.
- `src/lib/identity.tsx`: keep `useHeadingFont()` returning `font-hi-display` in Hindi, and add a small `useTextFont()`/`useHandFont()` helper returning the Devanagari class in Hindi so the tagline/signature spots (`font-hand` usages in hero, about, contact, timeline, section eyebrow, footer) switch cleanly instead of using Caveat/Kalam.
- No content or logic changes — presentation only.
