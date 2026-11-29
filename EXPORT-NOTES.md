# GitHub Pages export notes — Ravir's Realm

Source: Lovable project "Ravir's Realm" (4522620a-592e-44f7-a760-a05f34a367ea),
exported 2026-11-29. The live site at https://ravish.cyou keeps being served
by Lovable; this repo is a static mirror on GitHub Pages at
https://ravirscott.github.io/.

## How the deploy works

The app is a TanStack Start SSR app (Nitro server, Cloudflare preset).
GitHub Pages serves static files only, so the workflow:

1. `bun install` + `bun run build` (Vite + Nitro build)
2. `node scripts/prerender.mjs` — runs the built server locally, fetches
   every route (`/`, `/music`, `/books`, `/projects`, `/profiles`,
   `/contact`, `/sitemap.xml`) and writes the rendered HTML into `site/`,
   next to the public assets. Also copies the Lovable asset PNGs to their
   `/__l5e/assets-v1/<uuid>/...` paths (the built JS references them with
   relative URLs) and writes `404.html` as an SPA fallback.
3. Deploys `site/` with the `deploy-pages` action.

The prerendered home page was verified byte-identical to the live
ravish.cyou page (except Lovable's injected analytics script and the render
timestamp), so the mirror renders exactly like the original.

Requires the repo's Pages source to be "GitHub Actions"
(Settings -> Pages -> Build and deployment -> GitHub Actions).

## How the images are stored in this repo

The GitHub MCP tools transfer text only (the bulk `push_files` tool rejects
non-UTF-8 content, and single-file writes base64-encode the UTF-8 text).
So the 28 image files are stored here as base64 text alongside their real
names (`<path>.b64`, e.g. `src/assets/cover-flutes.png.b64`). Large ones are
split into numbered parts (`<path>.b64.00`, `.01`, ...) because a single
GitHub tool call cannot carry more than ~128 KB; `bun.lock` is split the
same way (`bun.lock.00`, `bun.lock.01`). The workflow
decodes them with `scripts/decode-assets.sh` right after checkout, before
`bun run build`, so the build sees the real binaries. The decoded bytes are
byte-identical to the originals (verified by matching the live site's hashed
asset filenames exactly).

To replace a `.b64` file with the real binary later (e.g. via the GitHub web
UI upload), delete the `.b64` file and add the binary at the same path
without the suffix; the decode script skips missing `.b64` files.

## Images that could NOT be recovered from Lovable

Lovable's `read_file` returns binary files as lossy UTF-8 text, so image
bytes cannot be pulled through the API, and these six JPGs are not referenced
by the live published site (no URL exists to download them from):

- `src/assets/blog-1.jpg`, `src/assets/blog-2.jpg`, `src/assets/blog-3.jpg`
- `src/assets/music-1.jpg`, `src/assets/music-2.jpg`, `src/assets/music-3.jpg`

The three `blog-*` images ARE imported by `src/content/work.ts` (blog post
thumbnails), so the build fails without files at those paths. They are
currently clearly-marked placeholder JPEGs (dark, with "Image unavailable in
export" text). This is safe today because the Blog section
(`src/components/sections/blog.tsx`) is not rendered by any route — the
placeholders never appear on the site (verified: they are dropped from the
built output). If the blog section is ever enabled, replace these three files
with the originals first.

The three `music-*` images are imported nowhere and do not affect the build;
they are placeholders only so the file tree stays complete.

All other images (11 JPGs, 8 PNGs, favicon, icon, OG image) are the original
bytes, verified by matching the live site's hashed asset filenames exactly.

## What this repo replaced

This repo previously served the "Ravir Scott — Sketchbook" site
(`index.html` + 4 sketch JPGs). That site was replaced by this portfolio on
2026-11-29 at the owner's direction; a backup is kept outside this repo.
