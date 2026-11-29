import type { Lang } from "@/content/types";

const MONTHS: Record<Lang, string[]> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  hi: [
    "जनवरी",
    "फ़रवरी",
    "मार्च",
    "अप्रैल",
    "मई",
    "जून",
    "जुलाई",
    "अगस्त",
    "सितंबर",
    "अक्तूबर",
    "नवंबर",
    "दिसंबर",
  ],
};

/** Deterministic date formatting (avoids server/client ICU differences). */
export function formatDate(iso: string, lang: Lang) {
  const [year, month, day] = iso.split("-");
  const monthName = MONTHS[lang][Number(month) - 1] ?? month;
  return `${Number(day)} ${monthName} ${year}`;
}
