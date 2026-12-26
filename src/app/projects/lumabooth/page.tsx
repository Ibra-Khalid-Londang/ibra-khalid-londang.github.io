import type { Metadata } from "next";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import CaseStudy from "./CaseStudy";

const project = PROJECTS.find(item => item.id === "lumabooth")!;
const canonical = PROFILE.website + project.caseStudyUrl;
const title = "LumaBooth · A browser photo studio | Ibra Khalid Londang";

export const metadata: Metadata = {
  title,
  description: project.cardSummary,
  alternates: { canonical },
  openGraph: {
    type: "article",
    title,
    description: project.cardSummary,
    url: canonical,
    images: [{ url: PROFILE.website + "/projects/lumabooth-cover.webp", width: 1280, height: 800, alt: project.imageAlt }],
  },
};

export default function Page() {
  return <CaseStudy project={project} />;
}
