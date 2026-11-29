import { Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { identity, skills, ui } from "@/content/identity";
import { useIdentity } from "@/lib/identity";

export function About({ tile, className }: { tile?: boolean; className?: string }) {
  const { s, l } = useIdentity();

  return (
    <Section id="about" tile={tile} className={className}>
      <SectionHeading
        index="#2"
        title={s(ui.sections.about)}
        tile={tile}
      />
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {l(identity.about).map((paragraph, i) => (
          <Reveal key={paragraph} delay={i * 0.06}>
            <p>{paragraph}</p>
          </Reveal>
        ))}
        <Reveal delay={0.18}>
          <p className="font-mono pt-2 text-xs tracking-[0.2em] text-foreground uppercase">
            — {s(identity.name)}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills({ tile, className }: { tile?: boolean; className?: string }) {
  const { s, l } = useIdentity();
  return (
    <Section id="skills" tile={tile} className={className}>
      <SectionHeading index="#4" title={s(ui.sections.skills)} tile={tile} />
      <ul className="flex flex-wrap gap-2">
        {l(skills).map((skill, i) => (
          <Reveal as="li" key={skill} delay={i * 0.03}>
            <span className="font-mono lift inline-block border border-border px-3 py-2 text-[0.6875rem] tracking-[0.14em] uppercase">
              {skill}
            </span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
