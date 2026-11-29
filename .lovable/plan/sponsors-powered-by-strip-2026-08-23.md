# Sponsors / Powered-By Strip

Add a sponsor-style logo strip (like the OpenClaw reference) directly above the footer, on every page.

## Placement

Rendered in `src/routes/__root.tsx` just before `<SiteFooter />`, so it appears sitewide at the very bottom above the footer.

## Design

- Small mono label heading: `SPONSORS` / Hindi equivalent, styled with the existing `mono-label` class.
- One row of equal cells separated by 1px hairline borders (same flat `panel` + border language used everywhere): 6 cells on desktop, 3 per row on tablet, 2 per row on mobile.
- Each cell shows the brand logo in monochrome (white on the electric-blue field) with the brand name in uppercase mono beneath it, matching site typography. Muted by default, full-contrast on hover.
- Logos rendered as inline monochrome SVG marks so they stay in the flat single-colour theme (no coloured PNG badges, no glow).

## Entries

1. ChatGPT — openai.com
2. Lovable — lovable.dev
3. GitHub — github.com
4. Nicnames — domain provider (name + logo only, no link unless you give a URL)
5. Discord — discord.com
6. Cloudflare — cloudflare.com
7. Hermes Agent — text/mark lockup

## Technical notes

New component `src/components/sponsors.tsx` with a local typed list (name, mark, optional href), plus bilingual heading text added to `src/content/identity.ts`. Presentation only — no data, routing, or SEO changes.
