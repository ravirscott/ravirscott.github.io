import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { profileGroups, profileHeading } from "@/content/profiles";
import { useIdentity } from "@/lib/identity";

export function Profiles({
  standalone,
  tile,
  className,
}: {
  standalone?: boolean;
  tile?: boolean;
  className?: string;
}) {
  const { s } = useIdentity();

  return (
    <Section id="profiles" tile={tile} className={className}>
      <SectionHeading
        index="#8"
        title={s(profileHeading)}
        as={standalone ? "h1" : "h2"}
        tile={tile}
      />
      <div className="space-y-8 sm:space-y-10">
        {profileGroups.map((group, gi) => (
          <Reveal key={s(group.heading)} delay={gi * 0.04}>
            <div className="mb-3 flex items-center gap-3">
              <h3 className="mono-label text-foreground">{s(group.heading)}</h3>
              <span className="rule hidden flex-1 sm:block" aria-hidden />
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((profile, i) => (
                <Reveal as="li" key={profile.url} delay={i * 0.015}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="me noreferrer"
                    className="panel lift flex h-full items-start justify-between gap-3 p-3"
                  >
                    <span className="min-w-0">
                      <span className="font-mono block text-xs tracking-[0.1em] break-words text-foreground uppercase">
                        {s(profile.label)}
                      </span>
                      <span className="mt-1 block text-xs break-words text-muted-foreground">
                        {s(profile.note)}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                </Reveal>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
