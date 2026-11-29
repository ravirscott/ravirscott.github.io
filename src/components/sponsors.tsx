import { siCloudflare, siDiscord, siGithub } from "simple-icons";

import { Reveal } from "@/components/motion-primitives";
import { ui } from "@/content/identity";
import { useIdentity } from "@/lib/identity";
import chatgptLogo from "@/assets/chatgpt-mono.png.asset.json";
import lovableLogo from "@/assets/lovable-mono.png.asset.json";
import nicnamesLogo from "@/assets/nicnames-mono.png.asset.json";
import hermesLogo from "@/assets/hermes-mono.png.asset.json";

type Sponsor = {
  name: string;
  href: string;
  /** simple-icons path data, rendered in a 24x24 viewBox */
  path?: string;
  /** monochrome white logo url */
  src?: string;
  /** wordmark-style logos are wider than tall */
  wide?: boolean;
};

const sponsors: Sponsor[] = [
  { name: "ChatGPT", href: "https://chatgpt.com", src: chatgptLogo.url },
  { name: "Lovable", href: "https://lovable.dev", src: lovableLogo.url },
  { name: "GitHub", href: "https://github.com", path: siGithub.path },
  {
    name: "Nicnames",
    href: "https://nicnames.in",
    src: nicnamesLogo.url,
    wide: true,
  },
  { name: "Discord", href: "https://discord.com", path: siDiscord.path },
  {
    name: "Cloudflare",
    href: "https://cloudflare.com",
    path: siCloudflare.path,
  },
  {
    name: "Hermes Agent",
    href: "https://nousresearch.com",
    src: hermesLogo.url,
  },
];

function Mark({ sponsor }: { sponsor: Sponsor }) {
  if (sponsor.path) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-8 fill-current sm:size-9"
      >
        <path d={sponsor.path} />
      </svg>
    );
  }

  return (
    <img
      src={sponsor.src}
      alt={`${sponsor.name} logo`}
      loading="lazy"
      className={
        sponsor.wide
          ? "h-4 w-auto max-w-full object-contain sm:h-5"
          : "size-8 object-contain sm:size-9"
      }
    />
  );
}


export function Sponsors() {
  const { s } = useIdentity();

  return (
    <section
      aria-label={s(ui.sponsors.heading)}
      className="border-t border-border"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <Reveal>
          <div className="mb-4 flex items-center gap-3">
            <h2 className="mono-label text-foreground">
              {s(ui.sponsors.heading)}
            </h2>
            <span className="rule flex-1" aria-hidden />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          {/* Flowing marquee strip on every width */}
          <div className="marquee-mask overflow-hidden border border-border">
            <div className="marquee-track">
              {[0, 1].map((set) => (
                <div key={set} className="flex shrink-0 items-center" aria-hidden={set === 1}>
                  {sponsors.map((sponsor) => (
                    <a
                      key={`${sponsor.name}-${set}`}
                      href={sponsor.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={sponsor.name}
                      title={sponsor.name}
                      className="flex w-[6.5rem] shrink-0 items-center justify-center px-4 py-5 text-foreground/70 opacity-80 transition hover:text-foreground hover:opacity-100 sm:w-40 sm:py-7"
                    >
                      <Mark sponsor={sponsor} />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
