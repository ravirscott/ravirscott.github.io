import { Link } from "@tanstack/react-router";

import ravishWordmark from "@/assets/ravish-wordmark.png.asset.json";


import { site, ui } from "@/content/identity";
import { useIdentity } from "@/lib/identity";

const footerLinks = [
  { to: "/projects", key: "projects" },
  { to: "/books", key: "books" },
  { to: "/music", key: "music" },
  { to: "/profiles", key: "profiles" },
  { to: "/contact", key: "contact" },
] as const;

export function SiteFooter() {
  const { s } = useIdentity();

  return (
    <footer className="blueprint relative overflow-hidden border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-8 sm:px-8 sm:pt-16 sm:pb-10">
        <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div className="min-w-0">
            <p className="mono-label">{s(ui.footer.line2)}</p>
            <Link to="/" aria-label="RAVISH" className="inline-block">
              <img
                src={ravishWordmark.url}
                alt="RAVISH"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="logo-lock mt-8 mb-2 h-10 w-auto max-w-full select-none object-contain sm:h-12 lg:h-14"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {s(ui.footer.line3)}
            </p>
          </div>

          <nav aria-label="Footer" className="min-w-0">
            <ul className="grid grid-cols-3 gap-x-3 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-x-4 sm:gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.to} className="min-w-0">
                  <Link
                    to={link.to}
                    className="font-mono block text-[0.625rem] tracking-[0.12em] whitespace-nowrap text-muted-foreground uppercase transition-colors hover:text-foreground sm:text-[0.625rem] sm:tracking-[0.18em]"
                  >
                    {s(ui.nav[link.key])}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="rule mt-8 mb-5" aria-hidden />

        <div className="grid gap-3 pb-1 text-center sm:grid-cols-[minmax(0,1fr)_auto] sm:text-left">
          <a
            href={`mailto:${site.email}`}
            className="font-mono min-w-0 text-[0.625rem] tracking-[0.18em] break-all text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            {site.email}
          </a>
          <p className="font-mono text-[0.625rem] tracking-[0.18em] text-muted-foreground uppercase sm:text-right">
            © {new Date().getUTCFullYear()} Ravir's Wire
          </p>
        </div>
      </div>
    </footer>
  );
}
