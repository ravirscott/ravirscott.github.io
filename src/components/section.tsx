import type { ReactNode } from "react";

import { Reveal } from "@/components/motion-primitives";
import { useHeadingFont, useIdentity } from "@/lib/identity";
import { cn } from "@/lib/utils";

/**
 * `tile` renders the section as a bento panel (used on the home grid).
 * Otherwise it renders as a full-width band (used on the standalone routes).
 */
export function Section({
  id,
  children,
  className,
  tile,
}: {
  id?: string | undefined;
  children: ReactNode;
  className?: string | undefined;
  tile?: boolean | undefined;
}) {
  if (tile) {
    return (
      <section
        id={id}
        className={cn("panel flex min-w-0 flex-col p-4 sm:p-6 lg:p-8", className)}
      >
        {children}
      </section>
    );
  }

  return (
    <section id={id} className={cn("relative py-12 sm:py-20", className)}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: As = "h2",
  index,
  tile,
}: {
  eyebrow?: string | undefined;
  title: string;
  description?: string | undefined;
  as?: "h1" | "h2" | undefined;
  index?: string | undefined;
  tile?: boolean | undefined;
}) {
  const headingFont = useHeadingFont();
  const { isHi } = useIdentity();

  return (
    <Reveal className={cn("mb-6", tile ? "sm:mb-7" : "max-w-2xl sm:mb-10")}>
      <div className="flex items-center gap-3">
        <span className="mono-label text-foreground/70">{index ?? "//"}</span>
        <span className="rule flex-1" aria-hidden />
      </div>
      <As
        className={cn(
          "mt-3 uppercase",
          tile ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl",
          !isHi && "tracking-tight",
          headingFont,
        )}
      >
        {title}
      </As>
      {eyebrow ? <p className="mono-label mt-2 normal-case">{eyebrow}</p> : null}
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Small bordered panel used inside sections. */
export function Panel({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string | undefined;
  label?: string | undefined;
}) {
  return (
    <div className={cn("panel lift flex min-w-0 flex-col p-4 sm:p-5", className)}>
      {label ? <span className="mono-label mb-3 block">{label}</span> : null}
      {children}
    </div>
  );
}
