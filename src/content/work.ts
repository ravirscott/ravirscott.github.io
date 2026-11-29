import type { Bi } from "./types";

import rankAi from "@/assets/project-rank-ai.jpg";
import songsImg from "@/assets/project-songs.jpg";
import portfolio from "@/assets/project-portfolio.jpg";
import blogImg from "@/assets/project-blog.jpg";
import knowledge from "@/assets/project-knowledge.jpg";
import bookData from "@/assets/book-data.jpg";
import bookRavir from "@/assets/book-ravir.jpg";
import bookAuto from "@/assets/book-auto.jpg";
import bookRavirAuto from "@/assets/book-ravir-auto.jpg";
import bookNextjs from "@/assets/book-nextjs.jpg";
import coverSangam from "@/assets/cover-sangam.png.asset.json";
import coverFlutes from "@/assets/cover-flutes.png.asset.json";
import coverKhat from "@/assets/cover-khat.png.asset.json";

import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export type Project = {
  id: string;
  title: Bi;
  description: Bi;
  tags: string[];
  image: string;
  demo: string;
  github: string;
};

export const projects: Project[] = [
  {
    id: "ravir-songs",
    title: { en: "Ravir Songs", hi: "रविर सॉन्ग्स" },
    description: {
      en: "A cinematic music player and favourites collection built around Sonma Pranpur artwork.",
      hi: "सोनमा प्राणपुर की कलाकृति पर आधारित सिनेमैटिक म्यूज़िक प्लेयर और पसंदीदा संग्रह।",
    },
    tags: ["Music", "Player", "Design"],
    image: songsImg,
    demo: "https://ravirsongs.lovable.app",
    github: "https://github.com/ravirscott",
  },
  {
    id: "ravir-rank-ai",
    title: { en: "Ravir Rank AI", hi: "रविर रैंक एआई" },
    description: {
      en: "A SaaS platform for digital identity management, entity SEO and Google Knowledge Panel assistance.",
      hi: "डिजिटल पहचान प्रबंधन, एंटिटी एसईओ और गूगल नॉलेज पैनल सहायता के लिए एक सास प्लेटफ़ॉर्म।",
    },
    tags: ["SaaS", "AI", "Entity SEO", "Knowledge Panel"],
    image: rankAi,
    demo: "https://ravir-rank-ai.lovable.app",
    github: "https://github.com/ravirscott",
  },
  {
    id: "ravir-press",
    title: { en: "Ravir Press", hi: "रविर प्रेस" },
    description: {
      en: "A premium tech news publication on AI, cybersecurity and the digital economy, with a writer dashboard.",
      hi: "एआई, साइबर सुरक्षा और डिजिटल इकोनॉमी पर प्रीमियम टेक न्यूज़ प्रकाशन, लेखक डैशबोर्ड के साथ।",
    },
    tags: ["Publishing", "News", "Dashboard"],
    image: blogImg,
    demo: "https://ravir-press.lovable.app",
    github: "https://github.com/ravirscott",
  },
  {
    id: "anonchat",
    title: { en: "ANONCHAT", hi: "एनॉनचैट" },
    description: {
      en: "Anonymous real-time chat with encrypted rooms — no identity, no trace.",
      hi: "एन्क्रिप्टेड रूम के साथ गुमनाम रियल-टाइम चैट — कोई पहचान नहीं, कोई निशान नहीं।",
    },
    tags: ["Realtime", "Privacy", "Encryption"],
    image: knowledge,
    demo: "https://ops-anonyme-production.up.railway.app/",
    github: "https://github.com/ravirscott/ops-anonyme",
  },
  {
    id: "portfolio",
    title: { en: "RAVISH Portfolio", hi: "रविश पोर्टफोलियो" },
    description: {
      en: "Official bilingual portfolio holding both identities in one home.",
      hi: "दोनों पहचानों को एक घर में रखने वाला आधिकारिक द्विभाषी पोर्टफोलियो।",
    },
    tags: ["Design", "Web", "Branding"],
    image: portfolio,
    demo: "https://ravirscott.in",
    github: "https://github.com/ravirscott",
  },
];

export type Book = {
  id: string;
  title: Bi;
  description: Bi;
  isbn: string;
  buy: string;
  cover: string;
};

export const books: Book[] = [
  {
    id: "ravish-kashyap-autobiography",
    title: {
      en: "Ravish Kashyap — Autobiography",
      hi: "रविश कश्यप — आत्मकथा",
    },
    description: {
      en: "The journey behind the village desk, told in the author's own voice. Kindle eBook, live on Amazon.",
      hi: "गाँव की मेज़ के पीछे की यात्रा, लेखक की अपनी आवाज़ में। किंडल ईबुक, अमेज़न पर उपलब्ध।",
    },
    isbn: "B0HDYCLXXL",
    buy: "https://www.amazon.in/dp/B0HDYCLXXL",
    cover: bookAuto,
  },
  {
    id: "ravir-scott-autobiography",
    title: { en: "Ravir Scott — Autobiography", hi: "रविर स्कॉट — आत्मकथा" },
    description: {
      en: "Emerging from silence: one mind carrying two public identities. Kindle eBook and paperback.",
      hi: "खामोशी से निकलती कहानी: एक सोच और दो सार्वजनिक पहचान। किंडल ईबुक और पेपरबैक।",
    },
    isbn: "B0G9FWC3YW",
    buy: "https://www.amazon.com/dp/B0G9FWC3YW",
    cover: bookRavirAuto,
  },
  {
    id: "turning-data-into-intelligence",
    title: {
      en: "Turning Data Into Intelligence",
      hi: "टर्निंग डेटा इनटू इंटेलिजेंस",
    },
    description: {
      en: "How raw information becomes insight, and insight becomes intelligence.",
      hi: "कैसे कच्ची जानकारी अंतर्दृष्टि बनती है और अंतर्दृष्टि बुद्धिमत्ता में बदलती है।",
    },
    isbn: "B0G8KJFTYV",
    buy: "https://www.amazon.com/dp/B0G8KJFTYV",
    cover: bookData,
  },
  {
    id: "blog-with-nextjs",
    title: { en: "Blog with Next.js", hi: "ब्लॉग विद नेक्स्ट.जेएस" },
    description: {
      en: "A practical guide to building and shipping a modern blog with Next.js.",
      hi: "नेक्स्ट.जेएस से आधुनिक ब्लॉग बनाने और लॉन्च करने की व्यावहारिक गाइड।",
    },
    isbn: "B0G6721J9S",
    buy: "https://www.amazon.com/dp/B0G6721J9S",
    cover: bookNextjs,
  },
  {
    id: "the-ravir",
    title: { en: "The Ravir", hi: "द रविर" },
    description: {
      en: "A strategic Hindi analysis of Machiavelli's timeless guide to power, influence and control.",
      hi: "शक्ति, प्रभाव और नियंत्रण पर मैकियावेली की कालजयी सोच का सामरिक हिंदी विश्लेषण।",
    },
    isbn: "GGKEY:FXUZN6BDN9R",
    buy: "https://play.google.com/store/books/details?id=FXUZN6BDN9R",
    cover: bookRavir,
  },
];

export type Release = {
  id: string;
  title: Bi;
  type: Bi;
  date: string;
  cover: string;
  listen: string;
};

export const releases: Release[] = [
  {
    id: "sangam",
    title: { en: "SANGAM", hi: "संगम" },
    type: { en: "Album", hi: "एल्बम" },
    date: "2026-02-14",
    cover: coverSangam.url,
    listen:
      "https://www.youtube.com/watch?v=H9YT8qdNupY&list=OLAK5uy_le-EWWAgCsRzNRO5qchd6cSOrdSM2JNRI",
  },
  {
    id: "flutes-of-sanatana",
    title: { en: "Flutes of Sanātana", hi: "फ्लूट्स ऑफ सनातन" },
    type: { en: "Single", hi: "सिंगल" },
    date: "2025-11-08",
    cover: coverFlutes.url,
    listen: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
  },
  {
    id: "khat",
    title: { en: "KHAT", hi: "खत" },
    type: { en: "Single", hi: "सिंगल" },
    date: "2025-09-05",
    cover: coverKhat.url,
    listen: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
  },
];


export type Song = { title: string; album?: string; url: string };

export const songs: Song[] = [
  {
    title: "Ravir Crave",
    album: "Ravir Crave",
    url: "https://open.spotify.com/artist/1u7rvL1GtodxI2NqgGHV4n",
  },
  {
    title: "cxxot",
    album: "cxxot",
    url: "https://open.spotify.com/artist/1u7rvL1GtodxI2NqgGHV4n",
  },
  {
    title: "Void Testament",
    album: "Void Testament",
    url: "https://open.spotify.com/artist/1u7rvL1GtodxI2NqgGHV4n",
  },
  {
    title: "Khamoshi",
    album: "SANGAM",
    url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
  },
  {
    title: "Intezzar Tera",
    album: "SANGAM",
    url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
  },
  {
    title: "Intezaar Tera",
    album: "SANGAM",
    url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
  },
  { title: "Khat", album: "Khat", url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_" },
  {
    title: "Flutes of Sanātana",
    album: "Flutes of Sanātana",
    url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
  },
  {
    title: "Lone Yet Loyal",
    album: "Lone Yet Loyal",
    url: "https://music.apple.com/in/artist/ravir-scott/1826115974",
  },
  {
    title: "ਸੁੰਦਰਤਾ ਦੀ ਸੁਰੀਂਘ",
    album: "ਸੁੰਦਰਤਾ ਦੀ ਸੁਰੀਂਘ",
    url: "https://music.amazon.in/artists/B0FHHMYV6D/ravir-scott",
  },
];

export const musicPlatforms: { label: string; url: string }[] = [
  { label: "Spotify", url: "https://open.spotify.com/artist/1u7rvL1GtodxI2NqgGHV4n" },
  { label: "Apple Music", url: "https://music.apple.com/in/artist/ravir-scott/1826115974" },
  { label: "Amazon Music", url: "https://music.amazon.in/artists/B0FHHMYV6D/ravir-scott" },
  { label: "JioSaavn", url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_" },
  { label: "YouTube Music", url: "https://youtube.com/@ravirscott" },
  { label: "Deezer", url: "https://www.deezer.com/search/ravir%20scott" },
  { label: "Tidal", url: "https://tidal.com/search?q=ravir%20scott" },
];

export type Milestone = { year: string; title: Bi; description: Bi };

export const timeline: Milestone[] = [
  {
    year: "2022",
    title: { en: "First Line of Python", hi: "पहली पायथन लाइन" },
    description: {
      en: "The first real code that made me believe I could build things.",
      hi: "पहला असली कोड जिसने मुझे विश्वास दिलाया कि मैं चीज़ें बना सकता हूँ।",
    },
  },
  {
    year: "2023",
    title: { en: "Coding Practice & Blogs", hi: "कोडिंग अभ्यास और ब्लॉग" },
    description: {
      en: "Solving problems daily and writing blogs to share what I learned.",
      hi: "रोज़ समस्याएँ हल करना और जो सीखा वह साझा करने के लिए ब्लॉग लिखना।",
    },
  },
  {
    year: "2024",
    title: { en: "AI Tools & the Open Web", hi: "एआई टूल्स और ओपन वेब" },
    description: {
      en: "Built AI tools, explored the dark web, and wandered deep into the internet.",
      hi: "एआई टूल बनाए, डार्क वेब देखा, और इंटरनेट में गहराई तक घूमा।",
    },
  },
  {
    year: "2025",
    title: { en: "AI Engineering & ML", hi: "एआई इंजीनियरिंग और एमएल" },
    description: {
      en: "Started real AI projects, learned how AI works, and began studying AI/ML.",
      hi: "असली एआई प्रोजेक्ट शुरू किए, एआई कैसे काम करता है सीखा, और एआई/एमएल पढ़ना शुरू किया।",
    },
  },
  {
    year: "2026",
    title: { en: "Now", hi: "अभी" },
    description: {
      en: "Writing books, studying, making music, and releasing songs worldwide — and finding my crush.",
      hi: "पुस्तकें लिखना, पढ़ाई, संगीत बनाना, और दुनिया भर में गीत रिलीज़ करना — और अपनी क्रश की तलाश।",
    },
  },
];

export const stats: { value: number; suffix?: string; label: Bi }[] = [
  { value: 9, suffix: "+", label: { en: "Projects", hi: "प्रोजेक्ट्स" } },
  { value: 5, suffix: "+", label: { en: "Books", hi: "पुस्तकें" } },
  { value: 90, suffix: "+", label: { en: "Articles", hi: "लेख" } },
  { value: 11, suffix: "+", label: { en: "Songs", hi: "गीत" } },
  { value: 25, suffix: "+", label: { en: "Repos", hi: "रिपो" } },
  { value: 90, suffix: "K+", label: { en: "Visitors", hi: "पाठक" } },
];

export type Post = {
  id: string;
  title: Bi;
  excerpt: Bi;
  category: Bi;
  date: string;
  image: string;
  url: string;
};

export const posts: Post[] = [
  {
    id: "ai-and-identity",
    title: {
      en: "AI, Search and the Shape of Digital Identity",
      hi: "एआई, सर्च और डिजिटल पहचान का स्वरूप",
    },
    excerpt: {
      en: "Why structured data decides how machines describe a creator.",
      hi: "संरचित डेटा तय करता है कि मशीनें किसी रचनाकार को कैसे बताती हैं।",
    },
    category: { en: "AI", hi: "एआई" },
    date: "2026-06-11",
    image: blog1,
    url: "https://medium.com/@ravirscott",
  },
  {
    id: "bedroom-studio",
    title: {
      en: "Recording an Album From a Village Room",
      hi: "गाँव के एक कमरे से एल्बम रिकॉर्ड करना",
    },
    excerpt: {
      en: "The gear, the patience and the silence that a good take needs.",
      hi: "एक अच्छे टेक के लिए ज़रूरी उपकरण, धैर्य और खामोशी।",
    },
    category: { en: "Music", hi: "संगीत" },
    date: "2026-04-28",
    image: blog2,
    url: "https://medium.com/@ravirscott",
  },
  {
    id: "two-identities",
    title: {
      en: "One Mind, Two Identities: A Personal Journey",
      hi: "एक सोच, दो पहचान: एक निजी यात्रा",
    },
    excerpt: {
      en: "Writing in Hindi, building in English, and belonging to both.",
      hi: "हिंदी में लिखना, अंग्रेज़ी में बनाना, और दोनों का होना।",
    },
    category: { en: "Personal Journey", hi: "निजी यात्रा" },
    date: "2026-02-09",
    image: blog3,
    url: "https://medium.com/@ravirscott",
  },
];

export const postCategories: Bi[] = [
  { en: "Technology", hi: "तकनीक" },
  { en: "AI", hi: "एआई" },
  { en: "Music", hi: "संगीत" },
  { en: "Development", hi: "डेवलपमेंट" },
  { en: "Writing", hi: "लेखन" },
  { en: "Personal Journey", hi: "निजी यात्रा" },
];
