import { createFileRoute } from "@tanstack/react-router";

import { Books } from "@/components/sections/books";
import { bookListSchema, breadcrumb, graph, pageLinks, pageMeta } from "@/lib/seo";

const title = "Ravish Books — Written by Ravir Scott | रविश कश्यप";
const description =
  "Books by Ravish (Ravir Scott / रविश कश्यप): the autobiographies, Turning Data Into Intelligence, The Ravir and Blog with Next.js — on Amazon Kindle and Google Play.";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: pageMeta({ title, description, path: "/books" }),
    links: pageLinks("/books"),
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          bookListSchema,
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Books", path: "/books" },
          ]),
        ]),
      },
    ],
  }),
  component: BooksPage,
});

function BooksPage() {
  return (
    <div className="spotlight">
      <Books standalone />
    </div>
  );
}
