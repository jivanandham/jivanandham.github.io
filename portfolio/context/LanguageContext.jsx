"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  FR_SITE,
  FR_BOOT_LINES,
  FR_DOMAINS,
  FR_PROJECTS,
  FR_POSTS,
  FR_EXPERIENCE,
  FR_EDUCATION,
  FR_NAV,
  FR_UI,
  EN_UI,
} from "../data/translations";
import {
  SITE as EN_SITE,
  BOOT_LINES as EN_BOOT_LINES,
  DOMAINS as EN_DOMAINS,
  PROJECTS as EN_PROJECTS,
  EXPERIENCE as EN_EXPERIENCE,
  EDUCATION as EN_EDUCATION,
  NAV as EN_NAV,
  CERTIFICATIONS,
  STACK,
  TOOLS,
  INFLUENCES,
} from "../data/site";
import { POSTS as EN_POSTS } from "../data/posts";
import {
  REGIONS,
  REGION_COOKIE,
  LANG_COOKIE,
  normalizeRegion,
  regionFromCountry,
  formatMonthLocale,
  formatDayLocale,
  formatDuration,
} from "../data/regions";

function buildT(lang) {
  const isFr = lang === "fr";
  return {
    site: isFr ? FR_SITE : EN_SITE,
    bootLines: isFr ? FR_BOOT_LINES : EN_BOOT_LINES,
    domains: isFr ? FR_DOMAINS : EN_DOMAINS,
    projects: isFr ? FR_PROJECTS : EN_PROJECTS,
    posts: isFr ? FR_POSTS : EN_POSTS,
    experience: isFr ? FR_EXPERIENCE : EN_EXPERIENCE,
    education: isFr ? FR_EDUCATION : EN_EDUCATION,
    certifications: CERTIFICATIONS,
    stack: STACK,
    tools: TOOLS,
    influences: INFLUENCES,
    nav: isFr ? FR_NAV : EN_NAV,
    ui: isFr ? FR_UI : EN_UI,
  };
}

const LanguageContext = createContext(null);

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function setCookie(name, value, days = 365) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function LanguageProvider({ children, initialLang = "en", initialRegion = "us" }) {
  const [lang, setLangState] = useState(initialLang === "fr" ? "fr" : "en");
  const [region, setRegionState] = useState(normalizeRegion(initialRegion) || "us");

  const setLang = useCallback((next) => {
    const l = next === "fr" ? "fr" : "en";
    setLangState(l);
    setCookie(LANG_COOKIE, l);
    document.documentElement.lang = l;
  }, []);

  const toggleLang = useCallback(() => setLang(lang === "fr" ? "en" : "fr"), [lang, setLang]);

  /** Switching market also switches to that market's language by default. */
  const setRegion = useCallback(
    (next, { keepLang = false } = {}) => {
      const r = normalizeRegion(next) || "us";
      setRegionState(r);
      setCookie(REGION_COOKIE, r);
      document.documentElement.dataset.region = r;
      if (!keepLang) setLang(REGIONS[r].defaultLang);
    },
    [setLang]
  );

  // Fallback for hosts without the middleware (e.g. a static preview):
  // if no region was ever stored, ask the geo endpoint once.
  useEffect(() => {
    document.documentElement.dataset.region = region;
    if (getCookie(REGION_COOKIE)) return;
    let cancelled = false;
    fetch("/api/geo")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setRegion(regionFromCountry(data.country, navigator.language || ""));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // Run once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(() => {
    const r = REGIONS[region];
    const locale = r.locale[lang];
    const present = lang === "fr" ? "Aujourd'hui" : "Present";
    return {
      lang,
      setLang,
      toggleLang,
      region,
      setRegion,
      regionInfo: r,
      locale,
      isFrance: region === "fr",
      detectedCountry: r.country,
      /** Pick the current-language string from a { en, fr } object. */
      pick: (obj) => (obj && typeof obj === "object" ? obj[lang] ?? obj.en : obj),
      fmtMonth: (ym) => formatMonthLocale(ym, locale, present),
      fmtDay: (dotted) => formatDayLocale(dotted, locale),
      fmtDuration: (start, end) => formatDuration(start, end, lang),
      t: buildT(lang),
    };
  }, [lang, region, setLang, toggleLang, setRegion]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

const FALLBACK = {
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  region: "us",
  setRegion: () => {},
  regionInfo: REGIONS.us,
  locale: "en-US",
  isFrance: false,
  detectedCountry: "US",
  pick: (o) => (o && typeof o === "object" ? o.en : o),
  fmtMonth: (ym) => formatMonthLocale(ym, "en-US", "Present"),
  fmtDay: (d) => formatDayLocale(d, "en-US"),
  fmtDuration: (s, e) => formatDuration(s, e, "en"),
  t: buildT("en"),
};

export function useLanguage() {
  return useContext(LanguageContext) ?? FALLBACK;
}
