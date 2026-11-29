import { Disc3, Instagram, Mail, MapPin, MessageCircle, Search } from "lucide-react";
import { useState } from "react";

import { MagneticLink, Reveal } from "@/components/motion-primitives";
import { Section, SectionHeading } from "@/components/section";
import { identity, site, ui } from "@/content/identity";
import { useIdentity } from "@/lib/identity";

export function Contact({
  standalone,
  tile,
  className,
}: {
  standalone?: boolean;
  tile?: boolean;
  className?: string;
}) {
  const { s } = useIdentity();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Message from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "font-mono mt-2 w-full rounded-none border border-input bg-background/40 px-3 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

  const rows = [
    {
      icon: Mail,
      label: s(identity.emailLabel),
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: MapPin,
      label: s(identity.locationLabel),
      value: s(identity.location),
      href: undefined as string | undefined,
    },
    {
      icon: Disc3,
      label: s(identity.companyLabel),
      value: "Ravir's Wire",
      href: identity.musicBrainzLabelUrl,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: identity.instagram1,
      href: identity.instagram1Url,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: identity.whatsappHandle,
      href: identity.whatsappUrl,
    },
    {
      icon: Search,
      label: s(identity.knowledgePanelLabel),
      value: "Google Knowledge Panel",
      href: identity.knowledgePanelUrl,
    },
  ];

  return (
    <Section id="contact" tile={tile} className={className}>
      <SectionHeading
        index="#10"
        title={s(ui.sections.contact)}
        as={standalone ? "h1" : "h2"}
        tile={tile}
      />
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <form onSubmit={handleSubmit} className="panel p-4 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="mono-label block">
                {s(ui.labels.name)}
                <input name="name" required className={field} />
              </label>
              <label className="mono-label block">
                {s(ui.labels.emailField)}
                <input name="email" type="email" required className={field} />
              </label>
            </div>
            <label className="mono-label mt-4 block">
              {s(ui.labels.message)}
              <textarea name="message" rows={5} required className={field} />
            </label>
            <MagneticLink
              type="submit"
              className="mt-6 w-full border border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary sm:w-auto"
            >
              {s(ui.labels.send)}
            </MagneticLink>
            {sent ? (
              <p role="status" className="font-mono mt-4 text-xs tracking-[0.14em] text-ok uppercase">
                {s(ui.labels.sent)}
              </p>
            ) : null}
          </form>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="panel h-full p-4 sm:p-6">
            
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {rows.map((row) => {
                const Icon = row.icon;
                const inner = (
                  <>
                    <Icon className="mt-0.5 size-4 shrink-0" />
                    <span className="min-w-0 break-words">
                      <span className="mono-label block">{row.label}</span>
                      <span className="mt-1 block text-sm">{row.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={row.label + row.value}>
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.href.startsWith("mailto:")
                          ? {}
                          : { target: "_blank", rel: "noreferrer" })}
                        className="flex items-start gap-3 px-1 py-3 text-foreground transition-colors hover:bg-primary/10"
                      >
                        {inner}
                      </a>
                    ) : (
                      <p className="flex items-start gap-3 px-1 py-3 text-foreground">{inner}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
