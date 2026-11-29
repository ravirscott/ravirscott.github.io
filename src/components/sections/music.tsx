import { Play } from "lucide-react";

import { Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { ui } from "@/content/identity";
import { musicPlatforms, releases, songs } from "@/content/work";
import { formatDate } from "@/lib/format";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function Music({
  standalone,
  tile,
  className,
}: {
  standalone?: boolean;
  tile?: boolean;
  className?: string;
}) {
  const { s, lang } = useIdentity();
  const headingFont = useHeadingFont();

  return (
    <Section id="music" tile={tile} className={className}>
      <SectionHeading
        index="#9"
        title={s(ui.sections.music)}
        as={standalone ? "h1" : "h2"}
        tile={tile}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {releases.map((release, i) => (
          <Reveal as="article" key={release.id} delay={i * 0.05}>
            <div className="panel lift h-full min-w-0 overflow-hidden">
              <div className="relative overflow-hidden border-b border-border bg-card">
                <img
                  src={release.cover}
                  width={800}
                  height={800}
                  loading="lazy"
                  alt={s(release.title)}
                  className="duotone aspect-square w-full object-cover"
                />
                <div className="halftone pointer-events-none absolute inset-0" aria-hidden />
                <div className="tint-blue" aria-hidden />
                <div className="dither" aria-hidden />

              </div>
              <div className="p-4">
                <p className="mono-label">{s(release.type)}</p>
                <h3 className={cn("mt-2 text-base uppercase", headingFont)}>{s(release.title)}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDate(release.date, lang)}
                </p>
                <a
                  href={release.listen}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono mt-4 inline-flex items-center gap-2 border border-primary bg-primary px-3 py-2 text-[0.625rem] tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-transparent hover:text-primary"
                >
                  <Play className="size-3.5" /> {s(ui.labels.listen)}
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.08} className="mt-8">
        <div className="mb-3 flex items-center gap-3">
          <h3 className="mono-label text-foreground">{s(ui.sections.songs)}</h3>
          <span className="rule hidden flex-1 sm:block" aria-hidden />
        </div>
        <ul className="panel divide-y divide-border">
          {songs.map((song, i) => (
            <li key={`${song.title}-${i}`}>
              <a
                href={song.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 items-center gap-3 px-3 py-3 transition-colors hover:bg-primary/10 sm:gap-4 sm:px-4"
              >
                <span className="font-mono w-6 shrink-0 text-xs tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono min-w-0 flex-1 text-xs tracking-[0.08em] break-words uppercase">
                  {song.title}
                </span>
                {song.album ? (
                  <span className="hidden text-xs text-muted-foreground sm:block">
                    {song.album}
                  </span>
                ) : null}
                <Play className="size-3.5 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>


      <Reveal delay={0.12} className="mt-6">
        <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
          {musicPlatforms.map((platform, i) => (
            <li
              key={platform.label}
              className={
                i === musicPlatforms.length - 1 &&
                musicPlatforms.length % 2 === 1
                  ? "col-span-2 sm:col-span-1"
                  : undefined
              }
            >
              <a
                href={platform.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono block w-full border border-border px-3 py-2 text-center text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:border-primary hover:text-foreground sm:w-auto sm:text-left"
              >
                {platform.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
