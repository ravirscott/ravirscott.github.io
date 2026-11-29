// Prerender the TanStack Start SSR app to a static site for GitHub Pages.
//
// Why this exists: the app is a TanStack Start (Nitro/Cloudflare) SSR app.
// GitHub Pages serves static files only, so after `bun run build` we run
// the built server locally, fetch every route, and write the rendered HTML
// into `site/` next to the public assets from `.output/public`.
//
// Also copies the Lovable-hosted asset PNGs (referenced by the built JS as
// relative `/__l5e/assets-v1/<uuid>/<file>` URLs) into `site/__l5e/...`
// so they resolve on Pages instead of 404ing.
//
// Usage: `bun run build && node scripts/prerender.mjs`
// Output: `site/` — deploy this directory to GitHub Pages.

import http from "node:http";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "site");
const publicDir = path.join(root, ".output", "public");

const ROUTES = ["/", "/music", "/books", "/projects", "/profiles", "/contact"];
const SITEMAP_ROUTE = "/sitemap.xml";

// The 8 PNGs imported via `*.asset.json` in the source. Their built URLs are
// `/__l5e/assets-v1/<uuid>/<file>` (see each file's `url` field).
const LOVABLE_PNGS = [
  "chatgpt-mono.png",
  "cover-flutes.png",
  "cover-khat.png",
  "cover-sangam.png",
  "hermes-mono.png",
  "lovable-mono.png",
  "nicnames-mono.png",
  "ravish-wordmark.png",
];

async function main() {
  const { default: handler } = await import(
    path.join(root, ".output", "server", "index.mjs")
  );

  // 1. Serve the built handler on localhost.
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://127.0.0.1");
      const request = new Request(url, {
        method: req.method,
        headers: req.headers,
      });
      const response = await handler.fetch(request, {}, { waitUntil: () => {} });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (error) {
      console.error("handler error:", error);
      res.writeHead(500);
      res.end("prerender server error");
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;

  try {
    // 2. Start from the built public assets.
    await mkdir(outDir, { recursive: true });
    await cp(publicDir, outDir, { recursive: true });

    // 3. Fetch every route and write its HTML.
    const pages = [...ROUTES, SITEMAP_ROUTE];
    for (const route of pages) {
      const res = await fetch(`http://127.0.0.1:${port}${route}`);
      if (!res.ok) {
        throw new Error(`prerender: ${route} -> HTTP ${res.status}`);
      }
      const body = await res.text();
      if (route === SITEMAP_ROUTE) {
        await writeFile(path.join(outDir, "sitemap.xml"), body);
        console.log("wrote sitemap.xml");
        continue;
      }
      const dir = route === "/" ? outDir : path.join(outDir, route.slice(1));
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, "index.html"), body);
      if (!body.includes("Ravish")) {
        throw new Error(`prerender: ${route} HTML looks wrong (no "Ravish" marker)`);
      }
      console.log(`wrote ${route} -> ${body.length} bytes`);
    }

    // 4. Copy the Lovable asset PNGs to their /__l5e/... paths.
    for (const name of LOVABLE_PNGS) {
      const meta = JSON.parse(
        await readFile(path.join(root, "src", "assets", `${name}.asset.json`), "utf8"),
      );
      const relUrl = meta.url.replace(/^\//, ""); // __l5e/assets-v1/<uuid>/<file>
      const dest = path.join(outDir, relUrl);
      await mkdir(path.dirname(dest), { recursive: true });
      await cp(path.join(root, "src", "assets", name), dest);
      console.log(`copied ${name} -> ${relUrl}`);
    }

    // 5. SPA fallback: unknown paths serve the home shell; the client router
    //    then renders the right route (all real routes are prerendered above).
    await cp(path.join(outDir, "index.html"), path.join(outDir, "404.html"));
    console.log("wrote 404.html (SPA fallback)");

    // 6. Tell GitHub Pages not to run Jekyll (it would ignore `_headers`
    //    and any underscore-prefixed paths). Harmless on other hosts.
    await writeFile(path.join(outDir, ".nojekyll"), "");

    console.log(`\nStatic site ready in ${outDir}`);
  } finally {
    server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
