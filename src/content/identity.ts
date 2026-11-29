import type { Bi, BiList } from "./types";

export const site = {
  name: "RAVISH",
  email: "hi@ravish.cyou",
  website: "https://ravirscott.in",
};

export const identity = {
  name: { en: "Ravir Scott", hi: "रविश कश्यप" } satisfies Bi,
  otherName: { en: "रविश कश्यप", hi: "Ravir Scott" } satisfies Bi,
  roles: {
    en: [
      "Independent Music Artist",
      "Author",
      "Developer",
      "Creator",
      "Founder",
      "Tech Blogger",
    ],
    hi: [
      "लेखक",
      "संगीतकार",
      "डेवलपर",
      "तकनीकी ब्लॉगर",
      "रचनाकार",
      "स्वतंत्र कलाकार",
    ],
  } satisfies BiList,
  heroRoles: {
    en: "Artist | Developer | Author",
    hi: "लेखक",
  } satisfies Bi,
  locationLabel: { en: "Location", hi: "स्थान" } satisfies Bi,
  location: {
    en: "Sonma, Begusarai, Bihar, India",
    hi: "सोनमा, बेगूसराय, बिहार",
  } satisfies Bi,
  emailLabel: { en: "Email", hi: "ईमेल" } satisfies Bi,
  companyLabel: { en: "Company", hi: "कंपनी" } satisfies Bi,
  musicBrainzLabelUrl: "https://musicbrainz.org/label/848e3225-12d0-492f-a711-1fc314dec061",
  instagram1: "_ravissh",
  instagram1Url: "https://instagram.com/_ravissh",
  whatsappHandle: "@ravixh",
  whatsappUrl: "https://wa.me/919000000000",
  knowledgePanelLabel: { en: "Knowledge Panel", hi: "नॉलेज पैनल" } satisfies Bi,
  knowledgePanelUrl: "https://share.google/CXqbHGi3aX0cKJWDh",
  about: {
    en: [
      "Ravir Scott (Ravish Kumar) is an Indian inde music artist, author, developer from Sonma, Begusarai.",
      "His work spans music, tech, writing, all things publishing and Knowledge panel building.",
    ],
    hi: [
      "रविश कश्यप (रविश कुमार) बिहार के बेगूसराय जिले के सोनमा गाँव से एक स्वतंत्र लेखक, संगीतकार, डेवलपर और रचनाकार हैं।",
      "इनका कार्य संगीत, तकनीक, लेखन, सभी प्रकाशन और नॉलेज पैनल निर्माण के क्षेत्रों में फैला हुआ है।",
    ],
  } satisfies BiList,
};

export const ui = {
  nav: {
    home: { en: "Home", hi: "मुख्य" },
    projects: { en: "Projects", hi: "प्रोजेक्ट्स" },
    books: { en: "Books", hi: "पुस्तकें" },
    music: { en: "Music", hi: "संगीत" },
    profiles: { en: "Profiles", hi: "प्रोफ़ाइल" },
    
    contact: { en: "Contact", hi: "संपर्क" },
  } satisfies Record<string, Bi>,
  hero: {
    explore: { en: "Explore Portfolio", hi: "पोर्टफोलियो देखें" },
    music: { en: "Music", hi: "संगीत" },
    books: { en: "Books", hi: "पुस्तकें" },
    contact: { en: "Contact", hi: "संपर्क" },
  } satisfies Record<string, Bi>,
  sections: {
    about: { en: "About", hi: "परिचय" },
    skills: { en: "Skills", hi: "कौशल" },
    projects: { en: "Projects", hi: "प्रोजेक्ट्स" },
    books: { en: "Books", hi: "पुस्तकें" },
    music: { en: "Music", hi: "संगीत" },
    songs: { en: "All Songs", hi: "सभी गीत" },
    profiles: { en: "Profiles", hi: "प्रोफ़ाइल" },
    timeline: { en: "The Long Road", hi: "लंबी यात्रा" },
    stats: { en: "In Numbers", hi: "आँकड़ों में" },
    blog: { en: "Latest Articles", hi: "नवीनतम लेख" },
    contact: { en: "Contact", hi: "संपर्क" },
  } satisfies Record<string, Bi>,
  labels: {
    demo: { en: "Demo", hi: "डेमो" },
    github: { en: "GitHub", hi: "गिटहब" },
    buy: { en: "Buy", hi: "खरीदें" },
    listen: { en: "Listen", hi: "सुनें" },
    isbn: { en: "ASIN", hi: "एएसआईएन" },
    viewAll: { en: "View all", hi: "सभी देखें" },
    name: { en: "Name", hi: "नाम" },
    emailField: { en: "Email", hi: "ईमेल" },
    subject: { en: "Subject", hi: "विषय" },
    message: { en: "Message", hi: "संदेश" },
    send: { en: "Send Message", hi: "संदेश भेजें" },
    sent: {
      en: "Thank you. Your message is ready to send from your mail app.",
      hi: "धन्यवाद। आपका संदेश आपके मेल ऐप से भेजने के लिए तैयार है।",
    },
    switchTheme: { en: "Toggle theme", hi: "थीम बदलें" },
    all: { en: "All", hi: "सभी" },
    readMore: { en: "Read", hi: "पढ़ें" },
  } satisfies Record<string, Bi>,
  sponsors: {
    heading: { en: "Sponsors", hi: "सहयोगी" },
  } satisfies Record<string, Bi>,
  footer: {

    line2: { en: "Ravir Scott | Ravish Kashyap", hi: "रविश कश्यप | Ravir Scott" },
    line3: {
      en: "P.S. — Made with SS, with love, from Sonma",
      hi: "पी.एस. — SS से बना, प्रेम के साथ, सोनमा से",
    },
  } satisfies Record<string, Bi>,
};

export const skills: BiList = {
  en: [
    "Music",
    "Writing",
    "Tech Blogging",
    "AI",
    "Prompt Engineer",
    "Programming",
    "Machine Learning",
    "SEO",
  ],
  hi: [
    "संगीत",
    "लेखन",
    "टेक ब्लॉगिंग",
    "एआई",
    "प्रॉम्प्ट इंजीनियर",
    "प्रोग्रामिंग",
    "मशीन लर्निंग",
    "एसईओ",
  ],
};
