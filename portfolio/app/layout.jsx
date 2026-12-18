import { headers, cookies } from "next/headers";
import { Inter, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import Footer from "../components/Footer";
import CommandLine from "../components/CommandLine";
import AgentChatbot from "../components/AgentChatbot";
import ErrorBoundary from "../components/ErrorBoundary";
import { LanguageProvider } from "../context/LanguageContext";
import { SITE, EXPERIENCE } from "../data/site";
import { REGION_COOKIE, LANG_COOKIE, normalizeRegion } from "../data/regions";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Set the theme before first paint to avoid a light/dark flash.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("jk-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

const DESCRIPTION =
  "Portfolio of Jeeva Krishnasamy: AI Engineer specializing in computer vision (YOLOv8 satellite detection, real-time edge tracking) and production LLM/RAG systems. Based in France (Talent Passport), open to work.";

export const metadata = {
  title: {
    default: "Jeeva Krishnasamy — AI Engineer & Computer Vision Specialist",
    template: "%s | Jeeva Krishnasamy",
  },
  description: DESCRIPTION,
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/?region=us",
      "fr-FR": "/?region=fr",
      "x-default": "/",
    },
  },
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    "Jeeva Krishnasamy",
    "Jivanandham Krishnasamy",
    "jivanandham",
    "AI engineer",
    "Computer vision specialist",
    "Ingénieur Intelligence Artificielle",
    "Ingénieur Vision par Ordinateur",
    "Machine Learning Engineer France",
    "YOLOv8 satellite imagery",
    "LangChain RAG assistant",
    "ByteTrack edge tracking",
    "FastAPI",
    "PyTorch",
    "AWS Certified Solutions Architect",
    "University of Pittsburgh AI",
    "French Talent Passport",
    "Paris AI Engineer",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: SITE.url,
    siteName: "Jeeva Krishnasamy — AI Engineer",
    title: "Jeeva Krishnasamy — AI Engineer & Computer Vision Specialist",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeeva Krishnasamy — AI Engineer & Computer Vision Specialist",
    description: DESCRIPTION,
    creator: "@jivanandham",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1020" },
  ],
  colorScheme: "light dark",
};

const current = EXPERIENCE.find((e) => !e.end);
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Person", "Engineer"],
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: ["Jivanandham Krishnasamy", "jivanandham"],
      url: SITE.url,
      image: `${SITE.url}/opengraph-image`,
      email: `mailto:${SITE.email}`,
      jobTitle: "AI Engineer & Computer Vision Specialist",
      ...(current && { worksFor: { "@type": "Organization", name: current.org } }),
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "University of Pittsburgh",
          sameAs: "https://www.pitt.edu",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Anna University",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "France",
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Computer Vision",
        "Deep Learning",
        "Large Language Models (LLM)",
        "Retrieval-Augmented Generation (RAG)",
        "YOLOv8",
        "RF-DETR",
        "Satellite Imagery Detection",
        "Edge AI & Tracking",
        "PyTorch",
        "FastAPI",
        "Industrial Automation",
        "AWS Solutions Architecture",
      ],
      knowsLanguage: ["en", "fr", "ta"],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Certified Solutions Architect – Associate",
          credentialCategory: "Certification",
          recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
        },
      ],
      sameAs: [SITE.github, SITE.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: "Jeeva Krishnasamy — AI Engineer Portfolio",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE.url}/#person` },
      inLanguage: ["en", "fr"],
    },
  ],
};

export default function RootLayout({ children }) {
  let serverLocale = "en";
  let serverRegion = "us";
  try {
    const cookieStore = cookies();
    const headerList = headers();
    serverLocale = headerList.get("x-user-locale") || cookieStore.get(LANG_COOKIE)?.value || "en";
    serverRegion =
      normalizeRegion(headerList.get("x-user-region")) ||
      normalizeRegion(cookieStore.get(REGION_COOKIE)?.value) ||
      "us";
  } catch {}
  if (serverLocale !== "fr") serverLocale = "en";

  return (
    <html
      lang={serverLocale}
      data-region={serverRegion}
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <LanguageProvider initialLang={serverLocale} initialRegion={serverRegion}>
          <a href="#content" className="skip-link">
            {serverLocale === "fr" ? "Aller au contenu" : "Skip to content"}
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
          <Header />
          <div className="no-print">
            <ErrorBoundary fallback="Command palette failed to load.">
              <CommandLine />
            </ErrorBoundary>
            <ErrorBoundary fallback="AI assistant failed to load. Please refresh.">
              <AgentChatbot />
            </ErrorBoundary>
          </div>
          <main id="content">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
