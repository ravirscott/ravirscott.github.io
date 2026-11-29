import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import ravishWordmark from "@/assets/ravish-wordmark.png.asset.json";


import { site, ui } from "@/content/identity";
import { useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", key: "home" },
  { to: "/projects", key: "projects" },
  { to: "/books", key: "books" },
  { to: "/music", key: "music" },
  { to: "/profiles", key: "profiles" },
  { to: "/contact", key: "contact" },
] as const;

function IdentitySwitcher({ full }: { full?: boolean }) {
  const { lang, setLang } = useIdentity();
  const base =
    "font-mono rounded-none text-[0.6875rem] tracking-[0.14em] uppercase whitespace-nowrap transition-colors";
  const size = full ? "flex-1 px-3 py-2.5 text-xs" : "px-3 py-1.5";

  return (
    <div
      role="group"
      aria-label="Identity switcher"
      className={cn("flex items-center border border-border p-0.5", full && "w-full")}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          base,
          size,
          lang === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        Ravir Scott
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        aria-pressed={lang === "hi"}
        className={cn(
          base,
          size,
          lang === "hi"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        रविश कश्यप
      </button>
    </div>
  );
}

export function SiteHeader() {
  const { s } = useIdentity();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" aria-label={site.name} className="min-w-0 lg:justify-self-start">
          <img
            src={ravishWordmark.url}
            alt={site.name}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="logo-lock h-4 w-auto max-w-full select-none object-contain sm:h-[1.125rem]"
          />
        </Link>

        <nav
          className="hidden items-center justify-center gap-5 lg:flex lg:justify-self-center"
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-mono text-[0.6875rem] tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground underline underline-offset-[6px]" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {s(ui.nav[link.key])}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:justify-self-end">
          <div className="hidden lg:block">
            <IdentitySwitcher />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid size-10 place-items-center border border-border text-muted-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border px-4 py-4 lg:hidden">
          <IdentitySwitcher full />
          <nav className="mt-3" aria-label="Mobile navigation">
            <ul className="flex flex-col divide-y divide-border border-y border-border">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="font-mono flex min-h-11 items-center px-2 text-xs tracking-[0.18em] text-muted-foreground uppercase hover:text-foreground"
                    activeProps={{ className: "text-foreground" }}
                    activeOptions={{ exact: link.to === "/" }}
                  >
                    {s(ui.nav[link.key])}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
