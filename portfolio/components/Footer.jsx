"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { RegionSwitch } from "./Header";
import styles from "./Footer.module.css";

export default function Footer() {
  const { t, lang, regionInfo, pick, fmtDay } = useLanguage();
  const fr = lang === "fr";

  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <p className={styles.name}>{t.site.name}</p>
          <p className={styles.desc}>{t.site.headline}</p>
          <p className={styles.desc}>
            <span aria-hidden="true">{regionInfo.flag}</span> {pick(regionInfo.availability)}
          </p>
        </div>

        <nav aria-label={fr ? "Pied de page" : "Footer"}>
          <p className={styles.heading}>{fr ? "Navigation" : "Explore"}</p>
          <ul className={styles.list}>
            {t.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/log">{fr ? "Lectures & influences" : "Reading & influences"}</Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className={styles.heading}>{fr ? "Contact" : "Connect"}</p>
          <ul className={styles.list}>
            <li>
              <a href={`mailto:${t.site.email}`}>{t.site.email}</a>
            </li>
            <li>
              <a href={t.site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </li>
            <li>
              <a href={t.site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </li>
            <li>
              <Link href="/resume">{pick(regionInfo.docName)}</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className={styles.heading}>{fr ? "Version du site" : "Site edition"}</p>
          <RegionSwitch />
          <p className={styles.hint}>
            {fr
              ? "Adapte les formats de date, le CV et les informations de disponibilité."
              : "Adapts date formats, the résumé/CV and availability details."}
          </p>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {t.site.lastUpdated.slice(0, 4)} {t.site.name}</span>
        <span>
          {t.ui.updatedOn} {fmtDay(t.site.lastUpdated)}
        </span>
      </div>
    </footer>
  );
}
