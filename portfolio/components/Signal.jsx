"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import styles from "./Signal.module.css";

const strip = (url) => url.replace(/^https?:\/\//, "");

export default function Signal() {
  const { t, lang, regionInfo, pick } = useLanguage();
  const [copied, setCopied] = useState(false);
  const fr = lang === "fr";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${t.site.email}`;
    }
  };

  const details = [
    { k: fr ? "Disponibilité" : "Availability", v: pick(regionInfo.availability) },
    { k: fr ? "Autorisation de travail" : "Work authorization", v: pick(regionInfo.workAuth) },
    { k: fr ? "Type de contrat" : "Engagement", v: pick(regionInfo.contract) },
    { k: fr ? "Fuseau horaire" : "Time zone", v: pick(regionInfo.hours) },
    { k: fr ? "Langues" : "Languages", v: t.site.languages },
    { k: fr ? "Délai de réponse" : "Response time", v: fr ? "Généralement sous 24 h" : "Usually within 24 hours" },
  ];

  return (
    <div className={`container ${styles.page}`}>
      <Reveal>
        <span className="label">Contact</span>
        <h1 className={styles.title}>
          {fr ? "Parlons de votre prochain projet IA." : "Let's talk about your next AI project."}
        </h1>
        <p className={styles.pitch}>{pick(regionInfo.pitch)}</p>
      </Reveal>

      <div className={styles.grid}>
        <Reveal delay={0.05} className={styles.channels}>
          <div className={styles.channel}>
            <div>
              <p className={styles.chLabel}>Email</p>
              <a className={styles.chValue} href={`mailto:${t.site.email}`}>
                {t.site.email}
              </a>
              <p className={styles.chNote}>{fr ? "Canal privilégié" : "Preferred channel"}</p>
            </div>
            <div className={styles.chActions}>
              <button type="button" className="btn btn-secondary" onClick={copyEmail} aria-live="polite">
                {copied ? (fr ? "Copié ✓" : "Copied ✓") : fr ? "Copier" : "Copy"}
              </button>
              <a className="btn btn-primary" href={`mailto:${t.site.email}`}>
                {fr ? "Écrire" : "Write"}
              </a>
            </div>
          </div>

          <a className={styles.channel} href={t.site.linkedin} target="_blank" rel="noopener noreferrer">
            <div>
              <p className={styles.chLabel}>LinkedIn</p>
              <p className={styles.chValue}>{strip(t.site.linkedin)}</p>
              <p className={styles.chNote}>{fr ? "Recommandations et réseau" : "Recommendations & network"}</p>
            </div>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>

          <a className={styles.channel} href={t.site.github} target="_blank" rel="noopener noreferrer">
            <div>
              <p className={styles.chLabel}>GitHub</p>
              <p className={styles.chValue}>{strip(t.site.github)}</p>
              <p className={styles.chNote}>{fr ? "Code et projets open source" : "Code & open-source work"}</p>
            </div>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>

          <Link className={styles.channel} href="/resume">
            <div>
              <p className={styles.chLabel}>{pick(regionInfo.docName)}</p>
              <p className={styles.chValue}>{pick(regionInfo.docTitle)}</p>
              <p className={styles.chNote}>
                {fr ? `Format ${regionInfo.paper}, prêt à imprimer` : `${regionInfo.paper} format, print-ready`}
              </p>
            </div>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <Reveal delay={0.1} as="aside" className={styles.details}>
          <p className={styles.detailsHead}>
            <span aria-hidden="true">{regionInfo.flag}</span>{" "}
            {fr ? `Informations — ${regionInfo.name.fr}` : `Hiring details — ${regionInfo.name.en}`}
          </p>
          <dl>
            {details.map((d) => (
              <div key={d.k} className={styles.row}>
                <dt>{d.k}</dt>
                <dd>{d.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  );
}
