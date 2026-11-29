import { createFileRoute } from "@tanstack/react-router";

import { Projects } from "@/components/sections/projects";
import { breadcrumb, graph, pageLinks, pageMeta, projectListSchema } from "@/lib/seo";

const title = "Ravish Projects — Built by Ravir Scott | रविश कश्यप";
const description =
  "Projects by Ravish (Ravir Scott): Ravir Songs, Ravir Rank AI, Ravir Press, ANONCHAT and the official portfolio — AI tools, music apps and web products.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: pageMeta({ title, description, path: "/projects" }),
    links: pageLinks("/projects"),
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          projectListSchema,
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]),
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="spotlight">
      <Projects standalone />
    </div>
  );
}
