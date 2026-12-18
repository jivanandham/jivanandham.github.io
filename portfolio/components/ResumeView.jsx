"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { CERTIFICATIONS, STACK, yearsOfExperience } from "../data/site";
import { RegionSwitch } from "./Header";
import styles from "./ResumeView.module.css";

const SKILL_GROUPS = [
  { en: "AI / ML", fr: "IA / ML", abbr: ["PY", "PT", "TF", "CV", "LL"] },
  { en: "Software", fr: "Développement", abbr: ["FA", "GO", "JS", "TS", "RE"] },
  { en: "Cloud & data", fr: "Cloud & données", abbr: ["DK", "AW", "GC", "AF", "SQ"] },
  { en: "Industrial", fr: "Industriel", abbr: ["PL"] },
];

const strip = (url) => url.replace(/^https?:\/\//, "");
const bullets = (text) => text.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý])/).filter(Boolean);

export default function ResumeView() {
  const { t, lang, region, regionInfo, pick, fmtMonth } = useLanguage();
  const fr = lang === "fr";
  const isFrCv = region === "fr";
  const years = yearsOfExperience();

  const L = {
    summary: isFrCv ? (fr ? "Profil" : "Profile") : fr ? "Résumé du profil" : "Summary",
    experience: fr ? "Expérience professionnelle" : "Professional Experience",
    projects: fr ? "Projets sélectionnés" : "Selected Projects",
    education: fr ? "Formation" : "Education",
    skills: fr ? "Compétences techniques" : "Technical Skills",
    certs: fr ? "Certifications" : "Certifications",
    languages: fr ? "Langues" : "Languages",
    status: fr ? "Situation" : "Status",
    print: fr ? "Imprimer / Enregistrer en PDF" : "Print / Save as PDF",
    format: fr ? "Format" : "Format",
    hint: isFrCv
      ? fr
        ? "Format français : A4, rubrique Langues et situation administrative (Passeport Talent) mises en avant."
        : "French format: A4 paper, with languages and work authorization (Talent Passport) stated up front."
      : fr
        ? "Format américain : papier Letter, centré sur l'impact, sans informations personnelles."
        : "U.S. format: Letter paper, impact-focused, with no personal details beyond contact information.",
  };

  const summary = fr
    ? `Ingénieur IA / ML avec plus de ${years} ans d'expérience en ingénierie, spécialisé en vision par ordinateur et systèmes LLM/RAG mis en production. Modèles de détection satellite à 90 % de précision, assistant RAG réduisant de 30 % les demandes répétitives, automatisation de plus de 15 sites industriels. Certifié AWS Solutions Architect.`
    : `AI / ML engineer with ${years}+ years of engineering experience, specializing in production computer vision and LLM/RAG systems. Shipped satellite-imagery detection at 90% precision, a RAG assistant that cut repetitive support requests by 30%, and automation across 15+ industrial facilities. AWS Certified Solutions Architect.`;

  const projects = t.projects.slice(0, isFrCv ? 3 : 4);

  return (
    <div className={styles.page}>
      {/* @page size follows the market: A4 in France, Letter in the U.S. */}
      <style>{`@page { size: ${regionInfo.paper}; margin: 14mm 14mm; }`}</style>

      <div className={`${styles.toolbar} no-print`}>
        <div>
          <span className="label">{pick(regionInfo.docTitle)}</span>
          <p className={styles.hint}>{L.hint}</p>
        </div>
        <div className={styles.toolbarActions}>
          <RegionSwitch />
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            {L.print}
          </button>
        </div>
      </div>

      <article className={`${styles.sheet} ${isFrCv ? styles.frCv : styles.usResume}`} lang={lang}>
        <header className={styles.head}>
          <div>
            <h1 className={styles.name}>{t.site.name}</h1>
            <p className={styles.title}>{t.site.headline}</p>
          </div>
          <ul className={styles.contact}>
            <li>
              <a href={`mailto:${t.site.email}`}>{t.site.email}</a>
            </li>
            <li>
              <a href={t.site.linkedin}>{strip(t.site.linkedin)}</a>
            </li>
            <li>
              <a href={t.site.github}>{strip(t.site.github)}</a>
            </li>
            <li>{pick(regionInfo.base)}</li>
          </ul>
        </header>

        {isFrCv && (
          <dl className={styles.statusRow}>
            <div>
              <dt>{L.status}</dt>
              <dd>{pick(regionInfo.workAuth)}</dd>
            </div>
            <div>
              <dt>{fr ? "Disponibilité" : "Availability"}</dt>
              <dd>{pick(regionInfo.availability)}</dd>
            </div>
            <div>
              <dt>{L.languages}</dt>
              <dd>{t.site.languages}</dd>
            </div>
          </dl>
        )}

        <section className={styles.block}>
          <h2>{L.summary}</h2>
          <p>{summary}</p>
        </section>

        <section className={styles.block}>
          <h2>{L.experience}</h2>
          {t.experience.map((job) => (
            <div key={`${job.org}-${job.start}`} className={styles.item}>
              <div className={styles.itemHead}>
                <p>
                  <strong>{job.role}</strong>
                  <span className={styles.sep}>·</span>
                  {job.org}
                </p>
                <p className={styles.meta}>
                  {fmtMonth(job.start)} – {fmtMonth(job.end)} · {job.place}
                </p>
              </div>
              <ul className={styles.bullets}>
                {bullets(job.summary).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className={styles.block}>
          <h2>{L.projects}</h2>
          {projects.map((p) => (
            <div key={p.slug} className={styles.item}>
              <div className={styles.itemHead}>
                <p>
                  <strong>{p.title}</strong>
                  <span className={styles.sep}>·</span>
                  <span className={styles.meta}>{p.tech.slice(0, 4).join(", ")}</span>
                </p>
                <p className={styles.meta}>{p.year}</p>
              </div>
              <p className={styles.projectText}>{p.blurb}</p>
            </div>
          ))}
        </section>

        <section className={styles.block}>
          <h2>{L.education}</h2>
          {t.education.map((ed) => (
            <div key={ed.degree} className={styles.itemHead}>
              <p>
                <strong>{ed.degree}</strong>
                <span className={styles.sep}>·</span>
                {ed.school}
                {!isFrCv && ed.gpa && <span className={styles.meta}> · GPA {ed.gpa}</span>}
              </p>
              <p className={styles.meta}>
                {ed.years} · {ed.place}
              </p>
            </div>
          ))}
        </section>

        <section className={`${styles.block} ${styles.twoCol}`}>
          <div>
            <h2>{L.skills}</h2>
            <dl className={styles.skills}>
              {SKILL_GROUPS.map((g) => (
                <div key={g.en}>
                  <dt>{g[lang]}</dt>
                  <dd>
                    {g.abbr
                      .map((a) => STACK.find((s) => s.abbr === a)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2>{L.certs}</h2>
            <ul className={styles.certs}>
              {CERTIFICATIONS.slice(0, 6).map((c) => (
                <li key={c.name}>
                  {c.issuer} — {c.name}
                </li>
              ))}
            </ul>
            {!isFrCv && (
              <>
                <h2 className={styles.subH}>{L.languages}</h2>
                <p>{t.site.languages}</p>
              </>
            )}
          </div>
        </section>
      </article>

      <p className={`${styles.footnote} no-print`}>
        {fr ? "Version web détaillée : " : "Full details online: "}
        <Link href="/work">{fr ? "projets" : "projects"}</Link> ·{" "}
        <Link href="/record">{fr ? "parcours" : "experience"}</Link>
      </p>
    </div>
  );
}
