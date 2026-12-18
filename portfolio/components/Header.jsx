"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OPEN_EVENT } from "./CommandLine";
import { useLanguage } from "../context/LanguageContext";
import { REGIONS, REGION_IDS } from "../data/regions";
import styles from "./Header.module.css";

const isActive = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/** Market switch: France / United States. */
export function RegionSwitch({ compact = false }) {
  const { region, setRegion, lang } = useLanguage();
  return (
    <div
      className={styles.segment}
      role="radiogroup"
      aria-label={lang === "fr" ? "Marché" : "Market"}
    >
      {REGION_IDS.map((id) => {
        const r = REGIONS[id];
        const on = region === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            className={`${styles.segBtn} ${on ? styles.segOn : ""}`}
            onClick={() => setRegion(id)}
            title={r.name[lang]}
          >
            <span aria-hidden="true">{r.flag}</span>
            <span>{compact ? r.short[lang] : r.name[lang]}</span>
          </button>
        );
      })}
    </div>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("jk-theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      className={styles.iconBtn}
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Light theme" : "Dark theme"}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, t, regionInfo, pick } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openCommandLine = () => window.dispatchEvent(new Event(OPEN_EVENT));
  const nextLang = lang === "fr" ? "en" : "fr";

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} no-print`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${t.site.name}, home`}>
          <span className={styles.mark} aria-hidden="true">JK</span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{t.site.name}</span>
            <span className={styles.brandRole}>{lang === "fr" ? "Ingénieur IA / ML" : "AI / ML Engineer"}</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.links}>
            {t.nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.link} ${active ? styles.active : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.tools}>
          <div className={styles.desktopOnly}>
            <RegionSwitch compact />
          </div>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.langBtn}`}
            onClick={() => setLang(nextLang)}
            aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
            title={lang === "fr" ? "English" : "Français"}
          >
            {nextLang.toUpperCase()}
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.desktopOnly}`}
            onClick={openCommandLine}
            aria-label={lang === "fr" ? "Rechercher (touche /)" : "Search (press /)"}
            title={lang === "fr" ? "Rechercher  /" : "Search  /"}
          >
            <SearchIcon />
          </button>
          <ThemeToggle />
          <Link href="/resume" className={`btn btn-primary ${styles.cta}`}>
            {pick(regionInfo.docName)}
          </Link>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={open ? styles.burgerX : ""} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`} hidden={!open}>
        <ul>
          {t.nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.mLink} ${active ? styles.mActive : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/resume" className={styles.mLink}>
              {pick(regionInfo.docName)}
            </Link>
          </li>
        </ul>
        <div className={styles.mRow}>
          <span className={styles.mLabel}>{lang === "fr" ? "Marché" : "Market"}</span>
          <RegionSwitch />
        </div>
      </div>
    </header>
  );
}
