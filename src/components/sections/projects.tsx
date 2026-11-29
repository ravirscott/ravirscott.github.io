import { ExternalLink, Github } from "lucide-react";

import { Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { ui } from "@/content/identity";
import { projects } from "@/content/work";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function Projects({
  limit,
  standalone,
  tile,
  className,
}: {
  limit?: number;
  standalone?: boolean;
  tile?: boolean;
  className?: string;
}) {
  const { s } = useIdentity();
  const headingFont = useHeadingFont();
  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <Section id="projects" tile={tile} className={className}>
      <SectionHeading
        index="#6"
        title={s(ui.sections.projects)}
        as={standalone ? "h1" : "h2"}
        tile={tile}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((project, i) => (
          <Reveal as="article" key={project.id} delay={i * 0.05}>
            <div className="panel lift flex h-full min-w-0 flex-col">
              <div className="relative overflow-hidden border-b border-border bg-card">
                <img
                  src={project.image}
                  width={1024}
                  height={640}
                  loading="lazy"
                  alt={s(project.title)}
                  className="duotone h-36 w-full object-cover object-top sm:h-40"
                />
                <div className="halftone pointer-events-none absolute inset-0" aria-hidden />
                <div className="tint-blue" aria-hidden />
                <div className="dither" aria-hidden />

              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-baseline gap-2">
                  <span className="mono-label shrink-0 text-foreground/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={cn("min-w-0 text-base uppercase sm:text-lg", headingFont)}>
                    {s(project.title)}
                  </h3>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s(project.description)}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono border border-border px-2 py-1 text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono inline-flex items-center gap-1.5 border border-primary bg-primary px-3 py-2 text-[0.625rem] tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-transparent hover:text-primary"
                  >
                    <ExternalLink className="size-3.5" /> {s(ui.labels.demo)}
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono inline-flex items-center gap-1.5 border border-border px-3 py-2 text-[0.625rem] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:border-primary hover:text-foreground"
                  >
                    <Github className="size-3.5" /> {s(ui.labels.github)}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
