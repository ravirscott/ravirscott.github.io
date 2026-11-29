import { createFileRoute } from "@tanstack/react-router";

import { Profiles } from "@/components/sections/profiles";
import {
  SITE_URL,
  PERSON_ID,
  breadcrumb,
  graph,
  organizationSchema,
  pageLinks,
  pageMeta,
  personSchema,
} from "@/lib/seo";

const title = "Ravish Official Profiles — Ravir Scott | रविश कश्यप";
const description =
  "All verified profiles of Ravish (Ravir Scott / रविश कश्यप): Spotify, Apple Music, YouTube, GitHub, IMDb, ORCID, Goodreads, LinkedIn, Medium and more.";

export const Route = createFileRoute("/profiles")({
  head: () => ({
    meta: pageMeta({ title, description, path: "/profiles", type: "profile" }),
    links: pageLinks("/profiles"),
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          personSchema,
          organizationSchema,
          {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/profiles#webpage`,
            url: `${SITE_URL}/profiles`,
            name: title,
            description,
            mainEntity: { "@id": PERSON_ID },
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Profiles", path: "/profiles" },
          ]),
        ]),
      },
    ],
  }),
  component: ProfilesPage,
});

function ProfilesPage() {
  return (
    <div className="spotlight">
      <Profiles standalone />
    </div>
  );
}
