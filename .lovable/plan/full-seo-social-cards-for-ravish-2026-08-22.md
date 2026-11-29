# Full SEO + Social Cards for RAVISH

Goal: rank for "Ravish", "Ravir Scott", "Ravish Kashyap", and show rich Facebook/X preview cards whenever any page of the site is shared.

## 1. Social share cards (Facebook + X)

- Generate one 1200x630 branded share image (dark #0B1020, portrait + "RAVISH", both names, roles line) saved to `public/og/ravish-og.jpg`, plus per-section reuse of existing art (hero portrait for `/`, music art for `/music`, book cover for `/books`).
- Add on every leaf route (never on `__root`): `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`, `twitter:image`, using absolute `https://ravish.cyou/...` URLs.
- Root keeps sitewide defaults: `og:site_name`, `og:locale` (`en_IN`) + `og:locale:alternate` (`hi_IN`), `twitter:card: summary_large_image`, `twitter:site`/`twitter:creator` = `@ravirscott`, `fb:app_id` omitted (not needed).

## 2. Titles and descriptions

Brand-first titles with all three name variants where natural, each under 60 chars; descriptions under 160 chars.

- `/` — Title: `Ravish (Ravir Scott) — Artist, Developer & Author`
  Description: `Ravish — Ravir Scott / रविश कश्यप — independent music artist, developer, author and creator from Begusarai, Bihar. Songs, books, projects and profiles.`
- `/music`, `/books`, `/projects`, `/profiles`, `/contact` get the same treatment, each leading with the entity name and its niche.
- Self-referencing absolute `canonical` and `og:url` on every route (`https://ravish.cyou/...`), replacing today's relative values.

## 3. JSON-LD structured data

- `__root.tsx`: `WebSite` (with `alternateName: ["Ravish", "Ravir Scott", "रविश कश्यप", "Ravish Kashyap"]`) + `SearchAction`.
- `/` : full `Person` graph — `name`, `alternateName` (all variants), `givenName`, `description` in EN, `jobTitle` array, `image`, `url`, `email`, `address`, `knowsAbout` (music, writing, AI, ML, SEO, programming), `worksFor` → `Organization` "Ravir's Wire" with the MusicBrainz label URL, and `sameAs` listing every profile link. Plus `ProfilePage` wrapper and `BreadcrumbList`.
- `/music`: `MusicGroup` with `sameAs` (Spotify, Apple, Amazon, JioSaavn, Deezer, Tidal, MusicBrainz) and every track as `MusicRecording` alongside the album list.
- `/books`: `ItemList` of `Book` entries with `author` as the same `Person` `@id`, `isbn`/`identifier`, `workExample` where relevant.
- `/projects`: `ItemList` of `CreativeWork`/`SoftwareApplication`.
- `/profiles`: `ProfilePage` + `Person` with the complete `sameAs` set (this is the strongest knowledge-panel signal).
- `/contact`: `ContactPage`.
- All Person references share one `@id` (`https://ravish.cyou/#person`) so the graph links up.

## 4. Crawling and indexing hygiene

- `public/robots.txt`: absolute sitemap URL `https://ravish.cyou/sitemap.xml`; keep full allow.
- `sitemap.xml` route: drop the removed `/blog` path, add `lastmod` and `priority`, and emit absolute `https://ravish.cyou` URLs.
- Add `hreflang`-style alternate hints (`en`, `hi`, `x-default`) pointing to `/` since language is a client toggle on the same URLs.
- Keep one `<h1>` per route, alt text on all images, and add `meta name="keywords"`-free (deprecated) — instead visible on-page text mentions "Ravish", "Ravir Scott", "रविश कश्यप" in the hero/about copy so the names are crawlable text, not just images.

## 5. Verification

Build check, then open `/`, `/music`, `/books`, `/profiles` in the preview and confirm the rendered `<head>` contains unique title/description, absolute canonical, `og:image`, `twitter:image`, and valid JSON-LD.

Note: Facebook and X cache previews. After this ships, previews for already-shared links refresh only via their debug tools (Facebook Sharing Debugger / X Card Validator) or on their own schedule.
