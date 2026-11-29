import { createFileRoute } from "@tanstack/react-router";

import { Music } from "@/components/sections/music";
import { breadcrumb, graph, musicGroupSchema, pageLinks, pageMeta } from "@/lib/seo";

const title = "Ravish Music — Songs by Ravir Scott | रविश कश्यप";
const description =
  "Listen to every Ravir Scott (Ravish) song and release on Spotify, Apple Music, Amazon Music, JioSaavn, Deezer and Tidal — indie, Hindi and devotional tracks.";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: pageMeta({ title, description, path: "/music", type: "music.musician" }),
    links: pageLinks("/music"),
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          musicGroupSchema,
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Music", path: "/music" },
          ]),
        ]),
      },
    ],
  }),
  component: MusicPage,
});

function MusicPage() {
  return (
    <div className="spotlight">
      <Music standalone />
    </div>
  );
}
