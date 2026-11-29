import { MapPin } from "lucide-react";
import { motion } from "motion/react";

import heroPortrait from "@/assets/hero-portrait.jpg";
import { MagneticLink, Particles } from "@/components/motion-primitives";
import { identity, ui } from "@/content/identity";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function Hero() {
  const { s, lang, isHi } = useIdentity();
  const headingFont = useHeadingFont();

  return (
    <section className="blueprint relative overflow-hidden border-b border-border">
      <Particles count={18} />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pt-10 pb-14 sm:gap-12 sm:px-8 sm:pt-20 sm:pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "linear" }}
          className="min-w-0 lg:order-last"
        >
          <div className="flex items-center gap-3">
            <span className="mono-label text-foreground/70">#1</span>
          </div>

          <h1
            className={cn(
              "mt-4 text-[2.625rem] leading-[1.02] uppercase sm:mt-6 sm:text-7xl lg:text-8xl",
              !isHi && "tracking-[-0.02em]",
              headingFont,
            )}
          >
            {s(identity.name)}
          </h1>

          <p className="font-mono mt-4 text-xs tracking-[0.22em] text-foreground/85 uppercase sm:mt-5 sm:text-sm">
            {s(identity.heroRoles)}
          </p>

          <div className="rule mt-6 w-full max-w-md sm:mt-8" aria-hidden />

          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground sm:mt-5">
            <MapPin className="size-4 shrink-0" />
            <span className="sr-only">{s(identity.locationLabel)}: </span>
            <span className="min-w-0">{s(identity.location)}</span>
          </p>

          <div className="mt-7 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-3">
            <MagneticLink
              href="#about"
              className="col-span-2 w-full border border-primary bg-primary px-4 py-2 text-primary-foreground hover:bg-transparent hover:text-primary sm:px-6"
            >
              {s(ui.hero.explore)}
            </MagneticLink>
            <MagneticLink
              to="/music"
              className="w-full border border-border px-4 py-2 text-foreground hover:border-primary sm:px-6"
            >
              {s(ui.hero.music)}
            </MagneticLink>
            <MagneticLink
              to="/books"
              className="w-full border border-border px-4 py-2 text-foreground hover:border-primary sm:px-6"
            >
              {s(ui.hero.books)}
            </MagneticLink>
            <MagneticLink
              to="/contact"
              className="col-span-2 w-full border border-border px-4 py-2 text-foreground hover:border-primary sm:px-6"
            >
              {s(ui.hero.contact)}
            </MagneticLink>
          </div>
        </motion.div>

        <motion.div
          className="relative order-first mx-auto w-full max-w-[13rem] sm:max-w-[18rem] lg:order-first lg:mx-0 lg:justify-self-start lg:max-w-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "linear" }}
        >
          <div className="panel relative overflow-hidden p-2">
            <div className="relative overflow-hidden bg-card">
              <img
                src={heroPortrait}
                width={1024}
                height={1280}
                alt={`${s(identity.name)} — portrait`}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="logo-lock duotone h-full w-full object-cover"
              />
              <div className="halftone pointer-events-none absolute inset-0" aria-hidden />
                <div className="dither" aria-hidden />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-1">
              <span className="mono-label truncate">{s(identity.otherName)}</span>
              <span className="mono-label shrink-0 text-foreground/70">01</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
