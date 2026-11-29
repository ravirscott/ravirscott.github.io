# RAVISH — Bilingual Cinematic Portfolio

A premium dark-luxury portfolio for one creator with two public identities: **Ravir Scott** (English) and **रविश कश्यप** (Hindi). Instant identity/language switching, no page reload, unified visuals.

## Notes on stack

This project runs on TanStack Start (React 19 + TypeScript + Tailwind v4 + Vite), not Next.js. Everything requested — SSR, per-route SEO metadata, JSON-LD, sitemap, static JSON content, Motion animations, Lucide icons — is fully supported. Deployment is through Lovable hosting rather than Vercel.

## Content model

All copy lives in typed static content files with `en` / `hi` pairs:

- `src/content/identity.ts` — names, roles, taglines, location, about text
- `src/content/projects.ts`, `books.ts`, `music.ts`, `profiles.ts`, `timeline.ts`, `stats.ts`, `blog.ts`, `skills.ts`

A React context (`IdentityProvider`) holds the active identity (`en` | `hi`), persists it to localStorage, sets `lang` on `<html>`, and animates content swaps. A `useIdentity()` hook returns the resolved strings so every section reads one source of truth.

## Design system

- Background `#0B1020`, cards `#111827`, accent `#F59E7A`, secondary `#64748B`, text `#F8FAFC`, borders `rgba(255,255,255,0.08)` — all defined as oklch tokens in `src/styles.css` plus gradient/glow/shadow tokens.
- Dark is the default theme; a light variant of the same tokens is provided with a toggle.
- Fonts loaded via `<link>` in the root route: Playfair Display + Cormorant Garamond (English headings), Caveat (handwritten accents), Kalam + Noto Serif Devanagari (Hindi headings), Hind (Hindi body). Hindi headings use Kalam/Noto Serif for the artistic handwritten feel.
- Effects: floating particle canvas layer, gradient spotlight following cursor on hero, scroll-reveal via Motion `whileInView`, magnetic hover buttons, glass cards with soft blur and hover glow. Motion is respected against `prefers-reduced-motion`.

## Page structure

Single cinematic home page at `/` with all sections in order, plus dedicated routes for deep-linking and SEO:

```text
/            hero, about, skills, featured projects, books, music, stats, timeline, blog, contact
/projects    full project grid
/books       bookshelf
/music       discography + embedded player
/profiles    all official links
/blog        article cards by category
/contact     form + email
```

Sections built:

1. **Hero** — huge bilingual name, stacked roles, location, four magnetic CTAs, animated artistic portrait (generated illustration) with glow ring and particles.
2. **Identity switcher** — sticky top nav with `[ Ravir Scott ] [ रविश कश्यप ]` pill toggle; swaps language, bio, labels, links, and document metadata instantly.
3. **About** — editorial two-column layout with handwritten signature accent.
4. **Skills** — animated staggered badges.
5. **Projects** — 5 cards (Ravir Rank AI, Ravir Songs, Ravir Scott Portfolio, Personal Blog, Knowledge Panel Project) with generated thumbnails, description, tags, Demo + GitHub buttons.
6. **Books** — 3 covers on an animated shelf with title, description, ISBN, buy link.
7. **Music** — release cards (cover art, date, listen button), platform link row (Spotify, Apple Music, Amazon Music, JioSaavn, YouTube Music, Deezer, Tidal), and an embedded Spotify artist player.
8. **Profiles** — grouped official link cards using the exact URLs supplied, labelled in Hindi with Hindi descriptions in Hindi mode.
9. **Timeline** — animated vertical timeline with the 7 milestones.
10. **Statistics** — scroll-triggered animated counters.
11. **Blog** — featured-image cards with category filters.
12. **Contact** — Name / Email / Subject / Message form with validation and success state, plus `ravishkxz@gmail.com`.
13. **Footer** — RAVISH, "One Person • Two Identities", both names, closing line.

## SEO and technical

- Per-route `head()` with unique title, description, og:title/description, og:type, twitter:card, canonical, and hero og:image where meaningful.
- JSON-LD: Person schema (with `alternateName` for the Hindi identity, `sameAs` covering every profile link), plus MusicGroup/MusicAlbum, Book, and CreativeWork schemas on the matching routes.
- `sitemap.xml` server route, `robots.txt`, web manifest + icons for PWA installability, lazy-loaded images, semantic landmarks, single H1 per route, keyboard-accessible controls, alt text everywhere.

## Contact form behaviour

Initial build keeps content fully static: the form validates client-side and opens a pre-filled mail draft to `ravishkxz@gmail.com` with a success confirmation. If you want submissions stored and emailed server-side instead, that needs Lovable Cloud enabled — say the word and it becomes a follow-up step.

## Assets

Generated with the image tool into `src/assets/`: artistic hero portrait, 5 project thumbnails, 3 book covers, 3 music cover arts, and blog featured images — all styled to the dark vintage-modern palette.
