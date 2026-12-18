// ─────────────────────────────────────────────────────────────
// Market-specific presentation for the two audiences the site serves.
//
// A "region" is independent of the UI language: a recruiter in Paris
// may read in English, and a U.S. hiring manager may read French.
// The region decides conventions (dates, CV vs. résumé, page size,
// availability wording); the language decides the words.
// ─────────────────────────────────────────────────────────────

export const REGION_COOKIE = "jk_region";
export const LANG_COOKIE = "jk_lang";

export const REGIONS = {
  fr: {
    id: "fr",
    country: "FR",
    flag: "🇫🇷",
    defaultLang: "fr",
    locale: { en: "en-GB", fr: "fr-FR" },
    timeZone: "Europe/Paris",
    paper: "A4",
    name: { en: "France", fr: "France" },
    short: { en: "FR", fr: "FR" },
    docName: { en: "CV", fr: "CV" },
    docTitle: { en: "Curriculum Vitae", fr: "Curriculum Vitae" },
    availability: {
      en: "Available immediately in France: on-site, hybrid or remote.",
      fr: "Disponible immédiatement en France : sur site, hybride ou télétravail.",
    },
    workAuth: {
      en: "French Talent Passport: full work authorization, no sponsorship needed.",
      fr: "Passeport Talent : autorisation de travail complète, aucun parrainage requis.",
    },
    workAuthShort: { en: "Talent Passport", fr: "Passeport Talent" },
    base: { en: "Based in France", fr: "Basé en France" },
    hours: { en: "CET · Paris time", fr: "CET · heure de Paris" },
    contract: { en: "CDI / full-time preferred", fr: "CDI de préférence (temps plein)" },
    pitch: {
      en: "Looking for an AI / ML engineer in France who has shipped computer vision and LLM systems to production? I'm work-authorized and ready to start.",
      fr: "Vous recherchez un ingénieur IA / ML en France ayant mis en production des systèmes de vision par ordinateur et de LLM ? Je suis autorisé à travailler et disponible dès maintenant.",
    },
  },
  us: {
    id: "us",
    country: "US",
    flag: "🇺🇸",
    defaultLang: "en",
    locale: { en: "en-US", fr: "fr-FR" },
    timeZone: "America/New_York",
    paper: "letter",
    name: { en: "United States", fr: "États-Unis" },
    short: { en: "US", fr: "US" },
    docName: { en: "Résumé", fr: "Résumé (US)" },
    docTitle: { en: "Résumé", fr: "Résumé (format américain)" },
    availability: {
      en: "Open to remote roles with U.S. teams and to relocation.",
      fr: "Ouvert aux postes en télétravail avec des équipes américaines et à la relocalisation.",
    },
    workAuth: {
      en: "U.S.-educated (M.S., University of Pittsburgh) with U.S. industry experience.",
      fr: "Formé aux États-Unis (M.S., University of Pittsburgh) avec une expérience professionnelle américaine.",
    },
    workAuthShort: { en: "Remote / relocation", fr: "Télétravail / relocalisation" },
    base: { en: "Remote · formerly Pittsburgh, PA", fr: "Télétravail · auparavant Pittsburgh, PA" },
    hours: { en: "Overlaps U.S. Eastern Time", fr: "Chevauchement avec l'heure de l'Est (US)" },
    contract: { en: "Full-time or contract", fr: "Temps plein ou freelance" },
    pitch: {
      en: "Hiring for an AI / ML engineer who ships computer vision and LLM systems that hold up in production? Let's talk about the role and the impact you need.",
      fr: "Vous recrutez un ingénieur IA / ML qui livre des systèmes de vision et de LLM fiables en production ? Parlons du poste et de l'impact attendu.",
    },
  },
};

export const REGION_IDS = Object.keys(REGIONS);

export const normalizeRegion = (value) => (value === "fr" || value === "us" ? value : null);

/** Map an ISO country code (and optional Accept-Language) to a region. */
export function regionFromCountry(country, acceptLanguage = "") {
  const c = (country || "").toUpperCase();
  if (c === "FR" || c === "BE" || c === "LU" || c === "MC" || c === "CH") return "fr";
  if (c === "US" || c === "CA") return "us";
  const al = acceptLanguage.toLowerCase();
  if (al.startsWith("fr") || al.includes(",fr")) return "fr";
  if (al.includes("en-us")) return "us";
  // Elsewhere in Europe the French positioning (EU work rights) is the better fit.
  const EUROPE = ["DE", "NL", "ES", "IT", "PT", "IE", "AT", "DK", "SE", "FI", "NO", "PL", "GB"];
  if (EUROPE.includes(c)) return "fr";
  return "us";
}

// ── Locale-aware formatting ──────────────────────────────────

/** "2024-09" → "Sep 2024" (en-US) / "sept. 2024" (fr-FR). */
export function formatMonthLocale(ym, locale, presentLabel) {
  if (!ym) return presentLabel;
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1, 1));
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(d);
}

/** "2026.09.30" → "September 30, 2026" (US) / "30 septembre 2026" (FR). */
export function formatDayLocale(dotted, locale) {
  const [y, m, d] = dotted.split(/[.-]/).map(Number);
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d))
  );
}

/** Duration between two "YYYY-MM" values in the visitor's language. */
export function formatDuration(start, end, lang) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = Math.max(1, (ey - sy) * 12 + (em - sm));
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (lang === "fr") {
    return [y && `${y} an${y > 1 ? "s" : ""}`, m && `${m} mois`].filter(Boolean).join(" ");
  }
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}
