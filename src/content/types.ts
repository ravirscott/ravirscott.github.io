export type Lang = "en" | "hi";

export type Bi = { en: string; hi: string };
export type BiList = { en: string[]; hi: string[] };

export const t = (v: Bi, lang: Lang) => v[lang];
