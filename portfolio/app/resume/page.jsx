import ResumeView from "../../components/ResumeView";
import { SITE } from "../../data/site";

export const metadata = {
  title: "Résumé / CV",
  description:
    "Printable résumé (U.S. format) and CV (French format) of Jeeva Krishnasamy, AI / ML engineer specializing in computer vision and LLM systems.",
  alternates: {
    canonical: "/resume",
    languages: {
      "en-US": "/resume?region=us",
      "fr-FR": "/resume?region=fr",
    },
  },
  openGraph: {
    title: "Résumé / CV — Jeeva Krishnasamy",
    url: `${SITE.url}/resume`,
  },
};

export default function ResumePage() {
  return <ResumeView />;
}
