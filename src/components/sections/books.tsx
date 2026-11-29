import { BookOpen } from "lucide-react";

import { Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { ui } from "@/content/identity";
import { books } from "@/content/work";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function Books({
  standalone,
  tile,
  className,
}: {
  standalone?: boolean;
  tile?: boolean;
  className?: string;
}) {
  const { s } = useIdentity();
  const headingFont = useHeadingFont();

  return (
    <Section id="books" tile={tile} className={className}>
      <SectionHeading
        index="#7"
        title={s(ui.sections.books)}
        as={standalone ? "h1" : "h2"}
        tile={tile}
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {books.map((book, i) => (
          <Reveal as="article" key={book.id} delay={i * 0.05}>
            <div className="panel lift flex h-full min-w-0 flex-col p-2 sm:p-3 lg:p-4">
              <div className="relative mx-auto aspect-[2/3] w-full max-w-[180px] overflow-hidden border border-border bg-card sm:max-w-[220px] lg:max-w-[240px]">
                <img
                  src={book.cover}
                  width={800}
                  height={1200}
                  loading="lazy"
                  alt={s(book.title)}
                  className="duotone h-full w-full object-cover"
                />
                <div className="halftone pointer-events-none absolute inset-0" aria-hidden />
                <div className="tint-blue" aria-hidden />
                <div className="dither" aria-hidden />
              </div>
              <h3 className={cn("mt-3 text-sm uppercase sm:text-base", headingFont)}>{s(book.title)}</h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-sm">
                {s(book.description)}
              </p>
              <p className="mono-label mt-3 break-all text-[0.625rem] sm:mt-4">
                {s(ui.labels.isbn)} {book.isbn}
              </p>
              <a
                href={book.buy}
                target="_blank"
                rel="noreferrer"
                className="font-mono mt-3 inline-flex items-center justify-center gap-2 border border-primary bg-primary px-2.5 py-1.5 text-[0.5625rem] tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-transparent hover:text-primary sm:mt-4 sm:px-3 sm:py-2 sm:text-[0.625rem]"
              >
                <BookOpen className="size-3 sm:size-3.5" /> {s(ui.labels.buy)}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
