# Footer RAVISH — slimmer, slightly bigger, Golem-style font

## Goal
The footer wordmark currently uses Rubik Mono One, which is very heavy and reads nothing like the reference. Swap it for a slim, rounded, modular display face closer to the "Golem" reference, make it a bit larger, and give it clear breathing room from the lines above and below.

## Changes

1. Font
   - Load a Golem-like Google font: Zen Dots (rounded, geometric, single medium weight, wide modular letterforms) as the primary, with Michroma and JetBrains Mono as fallbacks.
   - Point `--font-cutting` at it, so the wordmark stops rendering in the ultra-heavy Rubik Mono One.

2. Size and spacing
   - Slightly larger than the current size, but slim: roughly `text-4xl` on mobile, `text-6xl` on desktop.
   - Wider letter-spacing so the modular shapes read clearly.
   - Extra top and bottom margin plus relaxed line-height so it never touches the label above or the "P.S. — Made with SS…" line below.

3. Keep it language-independent
   - The wordmark stays hardcoded "RAVISH" with a fixed weight in both English and Hindi, exactly as now.

## Technical notes
- `src/routes/__root.tsx`: replace `family=Rubik+Mono+One` with `family=Zen+Dots` in the Google Fonts `<link>`.
- `src/styles.css`: `--font-cutting: "Zen Dots", "Michroma", "JetBrains Mono", sans-serif;`
- `src/components/site-footer.tsx`: wordmark classes → `mt-8 mb-2 text-4xl sm:text-5xl lg:text-6xl leading-[1.25] tracking-[0.06em]`.
- No other section uses `--font-cutting`, so nothing else shifts.
