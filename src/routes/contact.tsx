import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/sections/contact";
import {
  SITE_URL,
  PERSON_ID,
  breadcrumb,
  graph,
  pageLinks,
  pageMeta,
} from "@/lib/seo";

const title = "Contact Ravish — Ravir Scott | रविश कश्यप";
const description =
  "Get in touch with Ravish (Ravir Scott / रविश कश्यप) for music, writing, collaborations and development work — email hi@ravish.cyou.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta({ title, description, path: "/contact" }),
    links: pageLinks("/contact"),
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          {
            "@type": "ContactPage",
            "@id": `${SITE_URL}/contact#webpage`,
            url: `${SITE_URL}/contact`,
            name: title,
            description,
            mainEntity: { "@id": PERSON_ID },
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="spotlight">
      <Contact standalone />
    </div>
  );
}
