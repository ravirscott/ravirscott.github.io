import { books, projects, releases, songs } from "@/content/work";
import { profiles } from "@/content/profiles";

export const SITE_URL = "https://ravish.cyou";
export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const OG_IMAGE = `${SITE_URL}/og/ravish-og.jpg`;
export const OG_IMAGE_ALT =
  "RAVISH — Ravir Scott / रविश कश्यप — artist, developer and author";

const NAMES = ["Ravish", "Ravir Scott", "रविश कश्यप", "Ravish Kashyap", "Ravir"];

type MetaTag = Record<string, string>;

/**
 * Builds the full social + SEO meta set for one page.
 * Always self-referencing so crawlers attribute the page to itself.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  image = OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
  image?: string;
}): MetaTag[] {
  const url = `${SITE_URL}${path}`;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:image", content: image },
    { property: "og:image:secure_url", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:alt", content: OG_IMAGE_ALT },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: OG_IMAGE_ALT },
  ];
}

export function pageLinks(path: string) {
  const url = `${SITE_URL}${path}`;
  return [
    { rel: "canonical", href: url },
    { rel: "alternate", hrefLang: "en", href: url },
    { rel: "alternate", hrefLang: "hi", href: url },
    { rel: "alternate", hrefLang: "x-default", href: url },
  ];
}

const sameAs = profiles.map((profile) => profile.url);

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Ravir's Wire",
  description: "Independent creative label and studio founded by Ravir Scott.",
  url: "https://musicbrainz.org/label/848e3225-12d0-492f-a711-1fc314dec061",
  founder: { "@id": PERSON_ID },
  sameAs: ["https://musicbrainz.org/label/848e3225-12d0-492f-a711-1fc314dec061"],
};

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Ravir Scott",
  alternateName: NAMES,
  givenName: "Ravish",
  familyName: "Kashyap",
  description:
    "Ravish (Ravir Scott / रविश कश्यप) is an Indian independent music artist, author, developer and creator from Sonma, Begusarai, Bihar — releasing songs worldwide, publishing books and building AI products.",
  jobTitle: [
    "Independent Music Artist",
    "Author",
    "Software Developer",
    "Tech Blogger",
    "Creator",
    "Founder",
  ],
  url: SITE_URL,
  mainEntityOfPage: { "@id": `${SITE_URL}/#webpage` },
  image: OG_IMAGE,
  email: "mailto:hi@ravish.cyou",
  knowsLanguage: ["en", "hi"],
  knowsAbout: [
    "Music production",
    "Songwriting",
    "Writing and publishing",
    "Artificial intelligence",
    "Machine learning",
    "Prompt engineering",
    "Web development",
    "SEO",
  ],
  worksFor: { "@id": ORG_ID },
  founder: { "@id": ORG_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sonma, Begusarai",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
  sameAs,
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "RAVISH",
  alternateName: NAMES,
  inLanguage: ["en", "hi"],
  publisher: { "@id": PERSON_ID },
  about: { "@id": PERSON_ID },
};

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function graph(nodes: unknown[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
}

export const musicGroupSchema = {
  "@type": "MusicGroup",
  "@id": `${SITE_URL}/music#artist`,
  name: "Ravir Scott",
  alternateName: NAMES,
  url: `${SITE_URL}/music`,
  image: OG_IMAGE,
  genre: ["Indie", "Acoustic", "Devotional", "Lo-fi"],
  member: { "@id": PERSON_ID },
  recordLabel: { "@id": ORG_ID },
  sameAs,
  album: releases.map((release) => ({
    "@type": "MusicAlbum",
    name: release.title.en,
    datePublished: release.date,
    url: release.listen,
    byArtist: { "@id": `${SITE_URL}/music#artist` },
  })),
  track: songs.map((song) => ({
    "@type": "MusicRecording",
    name: song.title,
    url: song.url,
    inAlbum: song.album ? { "@type": "MusicAlbum", name: song.album } : undefined,
    byArtist: { "@id": `${SITE_URL}/music#artist` },
  })),
};

export const bookListSchema = {
  "@type": "ItemList",
  name: "Books by Ravir Scott",
  itemListElement: books.map((book, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Book",
      name: book.title.en,
      description: book.description.en,
      identifier: book.isbn,
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
      url: book.buy,
      bookFormat: "https://schema.org/EBook",
    },
  })),
};

export const projectListSchema = {
  "@type": "ItemList",
  name: "Projects by Ravir Scott",
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: project.title.en,
      description: project.description.en,
      url: project.demo,
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      keywords: project.tags.join(", "),
      author: { "@id": PERSON_ID },
    },
  })),
};
