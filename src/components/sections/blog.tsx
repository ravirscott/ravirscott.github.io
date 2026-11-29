import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { ui } from "@/content/identity";
import { postCategories, posts } from "@/content/work";
import { formatDate } from "@/lib/format";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function Blog({ standalone }: { standalone?: boolean }) {
  const { s, lang } = useIdentity();
  const headingFont = useHeadingFont();
  const [active, setActive] = useState<string | null>(null);

  const visible = active ? posts.filter((post) => post.category.en === active) : posts;

  return (
    <Section id="blog">
      <SectionHeading title={s(ui.sections.blog)} as={standalone ? "h1" : "h2"} />

      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive(null)}
          className={cn(
            "rounded-full border border-border px-3.5 py-1.5 text-xs transition-colors",
            active === null
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-primary",
          )}
        >
          {s(ui.labels.all)}
        </button>
        {postCategories.map((category) => (
          <button
            key={category.en}
            type="button"
            onClick={() => setActive(category.en)}
            className={cn(
              "rounded-full border border-border px-3.5 py-1.5 text-xs transition-colors",
              active === category.en
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            {s(category)}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {visible.map((post, i) => (
          <Reveal as="article" key={post.id} delay={i * 0.06}>
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="glass glow-hover block h-full overflow-hidden rounded-2xl"
            >
              <img
                src={post.image}
                width={1024}
                height={640}
                loading="lazy"
                alt={s(post.title)}
                className="h-40 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs tracking-[0.2em] text-primary uppercase">
                  {s(post.category)}
                </p>
                <h3 className={cn("mt-2 text-lg leading-snug", headingFont)}>{s(post.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s(post.excerpt)}
                </p>
                <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                  {formatDate(post.date, lang)}
                  <span aria-hidden>•</span>
                  <span className="text-primary">{s(ui.labels.readMore)}</span>
                  <ArrowUpRight className="size-3.5 text-primary" />
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
