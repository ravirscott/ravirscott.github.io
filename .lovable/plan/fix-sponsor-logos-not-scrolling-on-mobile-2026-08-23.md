# Fix: sponsor logos not scrolling on mobile

## What's happening

The marquee animation is correctly attached to the sponsor strip, but your device/browser has "reduce motion" turned on. A global rule in the stylesheet cuts every animation's duration to near-zero when that setting is detected, so the strip renders frozen at its start position. Verified live in the preview: the track's animation duration resolves to `1e-06s` and `prefers-reduced-motion` reports `true`.

## The fix

Exempt the sponsor marquee from the global reduce-motion override so the logos always flow left-to-right, on mobile and desktop:

- Keep the global reduce-motion rule for reveal/scale/fade effects (those are the ones that cause discomfort).
- Add an explicit override so the marquee keeps its real duration (a slightly slower, gentle 40s pass when reduce-motion is on, 28s otherwise).
- Keep hover-to-pause on desktop.

## Technical detail

In `src/styles.css`:
- Add `:not(.marquee-track)`-style exclusion (or an explicit `.marquee-track { animation-duration: 40s !important; }` inside the `@media (prefers-reduced-motion: reduce)` block placed after the global reset) so the marquee keeps animating.
- No changes needed in `src/components/sponsors.tsx`; the duplicated logo set and `translateX(-50%)` loop are already correct for a seamless infinite scroll.
