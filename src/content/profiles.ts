import type { Bi } from "./types";

export type Profile = { label: Bi; url: string; note: Bi };

export type ProfileGroup = { heading: Bi; items: Profile[] };

export const profileGroups: ProfileGroup[] = [
  {
    heading: { en: "Music Profiles", hi: "संगीत प्रोफ़ाइल" },
    items: [
      {
        label: { en: "Spotify", hi: "स्पॉटिफ़ाई" },
        url: "https://open.spotify.com/artist/1u7rvL1GtodxI2NqgGHV4n",
        note: { en: "Artist profile", hi: "कलाकार प्रोफ़ाइल" },
      },
      {
        label: { en: "Apple Music", hi: "ऐपल म्यूज़िक" },
        url: "https://music.apple.com/in/artist/ravir-scott/1826115974",
        note: { en: "Artist profile", hi: "कलाकार प्रोफ़ाइल" },
      },
      {
        label: { en: "Amazon Music", hi: "अमेज़न म्यूज़िक" },
        url: "https://music.amazon.in/artists/B0FHHMYV6D/ravir-scott",
        note: { en: "Artist profile", hi: "कलाकार प्रोफ़ाइल" },
      },
      {
        label: { en: "JioSaavn", hi: "जियोसावन" },
        url: "https://www.jiosaavn.com/artist/ravir-scott/ck6zgbq8FYY_",
        note: { en: "Artist profile", hi: "कलाकार प्रोफ़ाइल" },
      },
      {
        label: { en: "Deezer", hi: "डीज़र" },
        url: "https://www.deezer.com/en/artist/335437501",
        note: { en: "Artist profile", hi: "कलाकार प्रोफ़ाइल" },
      },
      {
        label: { en: "Tidal", hi: "टाइडल" },
        url: "https://tidal.com/artist/63530890",
        note: { en: "Artist profile", hi: "कलाकार प्रोफ़ाइल" },
      },
      {
        label: { en: "Bandlink", hi: "बैंडलिंक" },
        url: "https://band.link/ravirscott",
        note: { en: "All streaming links", hi: "सभी स्ट्रीमिंग लिंक" },
      },
      {
        label: { en: "MusicBrainz", hi: "म्यूज़िकब्रेन्ज़" },
        url: "https://musicbrainz.org/artist/2849a682-24f4-4581-8c5f-d788cf19c05b",
        note: { en: "Open music database", hi: "ओपन म्यूज़िक डेटाबेस" },
      },
    ],
  },
  {
    heading: { en: "Social Media", hi: "सोशल मीडिया" },
    items: [
      {
        label: { en: "YouTube", hi: "यूट्यूब" },
        url: "https://www.youtube.com/@ravirscott",
        note: { en: "Videos and music", hi: "वीडियो और संगीत" },
      },
      {
        label: { en: "X", hi: "एक्स" },
        url: "https://x.com/ravirscott",
        note: { en: "Short updates", hi: "छोटे अपडेट" },
      },
      {
        label: { en: "LinkedIn", hi: "लिंक्डइन" },
        url: "https://www.linkedin.com/in/ravir-scott",
        note: { en: "Professional profile", hi: "व्यावसायिक प्रोफ़ाइल" },
      },
      {
        label: { en: "GitHub", hi: "गिटहब" },
        url: "https://github.com/ravirscott",
        note: { en: "Code and open source", hi: "कोड और ओपन सोर्स" },
      },
      {
        label: { en: "Reddit", hi: "रेडिट" },
        url: "https://www.reddit.com/user/Ravirscott/",
        note: { en: "User profile", hi: "यूज़र प्रोफ़ाइल" },
      },
      {
        label: { en: "r/ravir_scott", hi: "r/ravir_scott" },
        url: "https://www.reddit.com/r/ravir_scott/",
        note: { en: "Community subreddit", hi: "समुदाय सबरेडिट" },
      },
      {
        label: { en: "Linktree", hi: "लिंकट्री" },
        url: "https://linktr.ee/ravirscott",
        note: { en: "All links", hi: "सभी लिंक" },
      },
      {
        label: { en: "About.me", hi: "अबाउट.मी" },
        url: "https://about.me/ravirscott",
        note: { en: "Personal card", hi: "व्यक्तिगत कार्ड" },
      },
    ],
  },
  {
    heading: {
      en: "Developer & Writing Profiles",
      hi: "डेवलपर और लेखन प्रोफ़ाइल",
    },
    items: [
      {
        label: { en: "Medium", hi: "मीडियम" },
        url: "https://medium.com/@ravirscott",
        note: { en: "Articles", hi: "लेख" },
      },
      {
        label: { en: "Hashnode", hi: "हैशनोड" },
        url: "https://ravirscott.hashnode.dev/",
        note: { en: "Developer blog", hi: "डेवलपर ब्लॉग" },
      },
      {
        label: { en: "Dev.to", hi: "डेव.टू" },
        url: "https://dev.to/ravirscott",
        note: { en: "Developer posts", hi: "डेवलपर पोस्ट" },
      },
      {
        label: { en: "AWS Builder", hi: "एडब्ल्यूएस बिल्डर" },
        url: "https://builder.aws.com/community/@ravirscott",
        note: { en: "Community builder", hi: "समुदाय बिल्डर" },
      },
      {
        label: { en: "Quora", hi: "क्वोरा" },
        url: "https://ravirscott.quora.com/",
        note: { en: "Q&A and writing", hi: "प्रश्न-उत्तर और लेखन" },
      },
    ],
  },
  {
    heading: { en: "Author & Research Profiles", hi: "लेखक और शोध प्रोफ़ाइल" },
    items: [
      {
        label: { en: "Amazon Author", hi: "अमेज़न लेखक" },
        url: "https://amazon.com/author/ravirscott",
        note: { en: "Author page", hi: "लेखक पृष्ठ" },
      },
      {
        label: { en: "Goodreads", hi: "गुडरीड्स" },
        url: "https://www.goodreads.com/author/show/63981962.Ravir_Scott",
        note: { en: "Author profile", hi: "लेखक प्रोफ़ाइल" },
      },
      {
        label: { en: "Open Library", hi: "ओपन लाइब्रेरी" },
        url: "https://openlibrary.org/people/ravirscott",
        note: { en: "Open catalog", hi: "ओपन सूची" },
      },
      {
        label: { en: "Google Scholar", hi: "गूगल स्कॉलर" },
        url: "https://scholar.google.com/citations?hl=en&user=8-2cCnAAAAAJ",
        note: { en: "Citations", hi: "उद्धरण" },
      },
      {
        label: { en: "ResearchGate", hi: "रिसर्चगेट" },
        url: "https://www.researchgate.net/profile/Ravir-Scott-2",
        note: { en: "Research profile", hi: "शोध प्रोफ़ाइल" },
      },
      {
        label: { en: "ORCID", hi: "ओआरसीआईडी" },
        url: "https://orcid.org/0009-0004-1132-8228",
        note: { en: "Research identifier", hi: "शोध पहचान" },
      },
    ],
  },
  {
    heading: { en: "Knowledge & Database Pages", hi: "ज्ञान और डेटाबेस पृष्ठ" },
    items: [
      {
        label: { en: "IMDb", hi: "आईएमडीबी" },
        url: "https://www.imdb.com/name/nm17511609/",
        note: { en: "Credits", hi: "क्रेडिट" },
      },
      {
        label: { en: "Fandom", hi: "फैंडम" },
        url: "https://ravir-scott.fandom.com/wiki/Ravir_Scott",
        note: { en: "Wiki page", hi: "विकि पृष्ठ" },
      },
      {
        label: { en: "Grokipedia", hi: "ग्रोकिपीडिया" },
        url: "https://grokipedia.com/page/Ravir_Scott",
        note: { en: "Knowledge page", hi: "ज्ञान पृष्ठ" },
      },
      {
        label: { en: "Songtexte", hi: "सॉन्गटेक्स्टे" },
        url: "https://www.songtexte.com/artist/ravir-scott-239d28b3.html",
        note: { en: "Lyrics archive", hi: "गीत संग्रह" },
      },
    ],
  },
];

// Flat list of every profile (for SEO schema / sitemap use).
export const profiles: Profile[] = profileGroups.flatMap((g) => g.items);

export const profileHeading: Bi = {
  en: "Ravir Scott Profiles",
  hi: "रविश कश्यप की प्रोफ़ाइल",
};
