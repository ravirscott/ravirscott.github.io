import { createFileRoute } from "@tanstack/react-router";

import { About, Skills } from "@/components/sections/about";
import { Books } from "@/components/sections/books";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Music } from "@/components/sections/music";
import { Profiles } from "@/components/sections/profiles";
import { Projects } from "@/components/sections/projects";
import { Stats, Timeline } from "@/components/sections/timeline";
import {
  SITE_URL,
  PERSON_ID,
  graph,
  organizationSchema,
  pageLinks,
  pageMeta,
  personSchema,
  websiteSchema,
} from "@/lib/seo";

const title = "Ravish — Ravir Scott | रविश कश्यप";
const description =
  "Ravish (Ravir Scott / रविश कश्यप) — Indian independent music artist, developer and author from Begusarai, Bihar. Songs, books, AI projects and official profiles.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...pageMeta({ title, description, path: "/", type: "profile" }),
      { property: "profile:first_name", content: "Ravish" },
      { property: "profile:last_name", content: "Kashyap" },
      { property: "profile:username", content: "ravirscott" },
    ],
    links: pageLinks("/"),
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          websiteSchema,
          organizationSchema,
          personSchema,
          {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/#webpage`,
            url: SITE_URL,
            name: title,
            description,
            inLanguage: ["en", "hi"],
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: { "@id": PERSON_ID },
          },
        ]),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-6">
          <About tile className="lg:col-span-4" />
          <Stats tile className="lg:col-span-2" />
          <Skills tile className="lg:col-span-2" />
          <Music tile className="lg:col-span-4" />
          <Projects limit={4} tile className="lg:col-span-4" />
          <Timeline tile className="lg:col-span-2" />
          <Books tile className="lg:col-span-6" />
          <Profiles tile className="lg:col-span-6" />
          <Contact tile className="lg:col-span-6" />
        </div>
      </div>
    </>
  );
}
