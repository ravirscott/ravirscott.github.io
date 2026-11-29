# Sponsors: Logos Only

Replace the sponsor cells' text-based monograms with the real logos, and remove every sponsor name from the strip.

## Changes

- Drop the name caption under each cell — logo only, centered in the cell.
- Use the four uploaded marks (registered as CDN assets, not committed binaries):
  - Nicnames — the blue "nic" wordmark
  - Hermes Agent — the NOUS mark
  - ChatGPT — the OpenAI knot
  - Lovable — the gradient heart
- Keep GitHub, Discord and Cloudflare as the existing inline `simple-icons` vectors.
- Since two uploads are dark-on-white and two are coloured, the raster logos render inside a small white-ish cell-safe box so they stay visible on the electric-blue field, with the same muted-to-full-contrast hover as now.
- Every cell links out (opens in a new tab), including the ones that had no link before:
  - ChatGPT → chatgpt.com
  - Lovable → lovable.dev
  - GitHub → github.com
  - Nicnames → nicnames.in
  - Discord → discord.com
  - Cloudflare → cloudflare.com
  - Hermes Agent → nousresearch.com
- Accessibility: each link keeps an `aria-label` with the sponsor name even though the name is no longer shown, plus `alt` text on the images. Heading stays `SPONSORS` / `सहयोगी`.

## Technical notes

Only `src/components/sponsors.tsx` changes, plus new `src/assets/*.asset.json` pointers created from the uploads via the assets CLI. No routing, data, or SEO changes.

## Open point

If `nicnames.in` is not the correct domain for Nicnames (or you prefer a different Hermes Agent URL), tell me and I'll swap the hrefs.
