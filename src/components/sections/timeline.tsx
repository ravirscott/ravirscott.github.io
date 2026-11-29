import { Counter, Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { ui } from "@/content/identity";
import { stats, timeline } from "@/content/work";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function Timeline({ tile, className }: { tile?: boolean; className?: string }) {
  const { s } = useIdentity();
  const headingFont = useHeadingFont();

  return (
    <Section id="timeline" tile={tile} className={className}>
      <SectionHeading index="#5" title={s(ui.sections.timeline)} tile={tile} />
      <ol className="relative border-l border-border pl-5 sm:pl-6">
        {timeline.map((item, i) => (
          <Reveal as="li" key={`${item.year}-${i}`} delay={i * 0.04} className="relative pb-7">
            <span
              className="absolute top-1.5 -left-[1.4rem] size-2 bg-primary sm:-left-[1.65rem]"
              aria-hidden
            />
            <p className="mono-label text-foreground">{item.year}</p>
            <h3 className={cn("mt-2 text-base uppercase", headingFont)}>{s(item.title)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {s(item.description)}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Stats({ tile, className }: { tile?: boolean; className?: string }) {
  const { s } = useIdentity();
  const headingFont = useHeadingFont();

  return (
    <Section id="stats" tile={tile} className={className}>
      <SectionHeading index="#3" title={s(ui.sections.stats)} tile={tile} />
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label.en} delay={i * 0.04}>
            <div className="panel lift flex flex-col p-3 sm:p-4">
              <dd className={cn("order-1 text-2xl tabular-nums sm:text-3xl", headingFont)}>
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="font-mono order-2 mt-2 min-w-0 text-[0.5rem] leading-tight tracking-[0.04em] text-muted-foreground uppercase sm:text-[0.5625rem]">{s(stat.label)}</dt>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
