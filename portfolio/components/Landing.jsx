"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { CERTIFICATIONS, yearsOfExperience } from "../data/site";
import Reveal from "./Reveal";
import styles from "./Landing.module.css";

const EASE = [0.16, 1, 0.3, 1];

const COPY = {
  en: {
    lead: (years) =>
      `I design, train and ship computer-vision and LLM systems that hold up in production: from satellite imagery and edge video analytics to retrieval-augmented assistants. ${years}+ years of engineering, from factory floors to the cloud.`,
    viewWork: "View projects",
    contact: "Get in touch",
    stats: (years) => [
      { value: `${years}+`, label: "years of engineering experience" },
      { value: "90%", label: "precision on satellite RTU detection" },
      { value: "30%", label: "fewer repetitive support requests (RAG)" },
      { value: "15+", label: "industrial facilities automated" },
    ],
    featured: "Selected work",
    featuredTitle: "Production systems, measurable outcomes",
    allProjects: "All projects",
    readCase: "Read case study",
    experience: "Experience",
    experienceTitle: "From industrial automation to applied AI",
    fullRecord: "Full experience & education",
    expertise: "Expertise",
    expertiseTitle: "What I bring to a team",
    pillars: [
      {
        title: "Computer vision",
        text: "Detection and tracking with YOLOv8/v11, RF-DETR and ByteTrack, trained on curated data and deployed to cloud or edge hardware.",
      },
      {
        title: "LLM & RAG systems",
        text: "Retrieval pipelines with re-ranking, evaluation and guardrails; LangChain, Hugging Face, vLLM; gateways with rate limiting and fallback.",
      },
      {
        title: "Data & MLOps",
        text: "Python ETL, Airflow orchestration, FastAPI services, Docker and CI/CD on AWS (certified Solutions Architect) and GCP.",
      },
    ],
    profile: "Profile",
    based: "Location",
    auth: "Work status",
    langs: "Languages",
    education: "Education",
    educationValue: "M.S. Information Science (AI), University of Pittsburgh",
    certified: "Certified",
    ctaTitle: "Let's build something that ships.",
    email: "Email me",
  },
  fr: {
    lead: (years) =>
      `Je conçois, entraîne et mets en production des systèmes de vision par ordinateur et de LLM fiables : imagerie satellite, analyse vidéo embarquée, assistants RAG. Plus de ${years} ans d'ingénierie, de l'usine au cloud.`,
    viewWork: "Voir les projets",
    contact: "Me contacter",
    stats: (years) => [
      { value: `${years}+`, label: "ans d'expérience en ingénierie" },
      { value: "90 %", label: "de précision en détection satellite" },
      { value: "30 %", label: "de demandes répétitives en moins (RAG)" },
      { value: "15+", label: "sites industriels automatisés" },
    ],
    featured: "Réalisations",
    featuredTitle: "Des systèmes en production, des résultats mesurables",
    allProjects: "Tous les projets",
    readCase: "Voir l'étude de cas",
    experience: "Parcours",
    experienceTitle: "De l'automatisation industrielle à l'IA appliquée",
    fullRecord: "Parcours et formation complets",
    expertise: "Expertise",
    expertiseTitle: "Ce que j'apporte à une équipe",
    pillars: [
      {
        title: "Vision par ordinateur",
        text: "Détection et suivi avec YOLOv8/v11, RF-DETR et ByteTrack, entraînés sur des données qualifiées et déployés dans le cloud ou en embarqué.",
      },
      {
        title: "Systèmes LLM & RAG",
        text: "Pipelines de recherche avec reclassement, évaluation et garde-fous ; LangChain, Hugging Face, vLLM ; passerelles avec limitation de débit et bascule.",
      },
      {
        title: "Données & MLOps",
        text: "ETL Python, orchestration Airflow, services FastAPI, Docker et CI/CD sur AWS (Solutions Architect certifié) et GCP.",
      },
    ],
    profile: "Profil",
    based: "Localisation",
    auth: "Statut",
    langs: "Langues",
    education: "Formation",
    educationValue: "M.S. Sciences de l'information (IA), University of Pittsburgh",
    certified: "Certifié",
    ctaTitle: "Construisons quelque chose qui part en production.",
    email: "M'écrire",
  },
};

export default function Landing() {
  const { t, lang, regionInfo, pick, fmtMonth } = useLanguage();
  const reduce = useReducedMotion();
  const c = COPY[lang];
  const years = yearsOfExperience();
  const featured = t.projects.slice(0, 3);
  const roles = t.experience.slice(0, 3);

  const rise = (delay = 0) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: EASE } };

  return (
    <>
      {/* ── Hero ──────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <motion.p className={styles.status} {...rise(0)}>
              <span className={styles.statusDot} aria-hidden="true" />
              {pick(regionInfo.availability)}
            </motion.p>

            <motion.h1 className={styles.name} {...rise(0.05)}>
              {t.site.name}
            </motion.h1>

            <motion.p className={styles.headline} {...rise(0.1)}>
              {lang === "fr" ? (
                <>
                  Ingénieur IA / ML spécialisé en <em>vision par ordinateur</em> et <em>systèmes LLM</em>.
                </>
              ) : (
                <>
                  AI / ML Engineer specializing in <em>computer vision</em> and <em>LLM systems</em>.
                </>
              )}
            </motion.p>

            <motion.p className={styles.lead} {...rise(0.15)}>
              {c.lead(years)}
            </motion.p>

            <motion.div className={styles.actions} {...rise(0.2)}>
              <Link href="/work" className="btn btn-primary">
                {c.viewWork}
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/resume" className="btn btn-secondary">
                {pick(regionInfo.docName)}
              </Link>
              <Link href="/signal" className="btn btn-ghost">
                {c.contact}
              </Link>
            </motion.div>
          </div>

          <motion.aside className={styles.card} aria-label={c.profile} {...rise(0.15)}>
            <div className={styles.cardHead}>
              <span className={styles.avatar} aria-hidden="true">JK</span>
              <div>
                <p className={styles.cardName}>{t.site.name}</p>
                <p className={styles.cardRole}>{t.site.headline}</p>
              </div>
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>{c.based}</dt>
                <dd>
                  <span aria-hidden="true">{regionInfo.flag}</span> {pick(regionInfo.base)}
                </dd>
              </div>
              <div>
                <dt>{c.auth}</dt>
                <dd>{pick(regionInfo.workAuthShort)}</dd>
              </div>
              <div>
                <dt>{c.education}</dt>
                <dd>{c.educationValue}</dd>
              </div>
              <div>
                <dt>{c.certified}</dt>
                <dd>AWS {CERTIFICATIONS[0].name}</dd>
              </div>
              <div>
                <dt>{c.langs}</dt>
                <dd>{t.site.languages}</dd>
              </div>
            </dl>
          </motion.aside>
        </div>

        <div className="container">
          <ul className={styles.stats}>
            {c.stats(years).map((s) => (
              <li key={s.label}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Featured projects ─────────────────────────── */}
      <section className={styles.section}>
        <div className="container">
          <Reveal className={styles.sectionHead}>
            <div>
              <span className="label">{c.featured}</span>
              <h2 className={styles.h2}>{c.featuredTitle}</h2>
            </div>
            <Link href="/work" className={styles.more}>
              {c.allProjects} <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <div className={styles.projects}>
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} className={styles.projectWrap}>
                <Link href={`/work#${p.slug}`} className={styles.project}>
                  <span className={styles.projectMeta}>
                    <span>{p.year}</span>
                    <span>{p.domains.map((d) => t.domains.find((x) => x.id === d)?.label ?? d).join(" · ")}</span>
                  </span>
                  <h3 className={styles.projectTitle}>{p.title}</h3>
                  <p className={styles.projectBlurb}>{p.blurb}</p>
                  <ul className={styles.tags}>
                    {p.tech.slice(0, 4).map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <span className={styles.projectLink}>
                    {c.readCase} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Expertise ─────────────────────────────────── */}
      <section className={`${styles.section} ${styles.tinted}`}>
        <div className="container">
          <Reveal>
            <span className="label">{c.expertise}</span>
            <h2 className={styles.h2}>{c.expertiseTitle}</h2>
          </Reveal>
          <div className={styles.pillars}>
            {c.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className={styles.pillar}>
                <span className={styles.pillarNum}>0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience snapshot ───────────────────────── */}
      <section className={styles.section}>
        <div className="container">
          <Reveal className={styles.sectionHead}>
            <div>
              <span className="label">{c.experience}</span>
              <h2 className={styles.h2}>{c.experienceTitle}</h2>
            </div>
            <Link href="/record" className={styles.more}>
              {c.fullRecord} <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <ol className={styles.roles}>
            {roles.map((r, i) => (
              <Reveal as="li" key={`${r.org}-${r.start}`} delay={i * 0.05} className={styles.role}>
                <span className={styles.roleDates}>
                  {fmtMonth(r.start)} – {fmtMonth(r.end)}
                </span>
                <div>
                  <h3 className={styles.roleTitle}>{r.role}</h3>
                  <p className={styles.roleOrg}>
                    {r.org} · {r.place}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Region-aware call to action ───────────────── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <Reveal className={styles.cta}>
            <div>
              <h2 className={styles.ctaTitle}>{c.ctaTitle}</h2>
              <p className={styles.ctaText}>{pick(regionInfo.pitch)}</p>
              <p className={styles.ctaAuth}>
                <span aria-hidden="true">{regionInfo.flag}</span> {pick(regionInfo.workAuth)}
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a href={`mailto:${t.site.email}`} className="btn btn-primary">
                {c.email}
              </a>
              <a href={t.site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
