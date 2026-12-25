import type { Metadata } from "next";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import CaseStudy from "./CaseStudy";

const project = PROJECTS.find(({ id }) => id === "paradoks-mesuji")!;
const canonical = PROFILE.website + project.caseStudyUrl;
const title = `${project.title} · Education inequality in Lampung | ${PROFILE.name}`;

export const metadata: Metadata = {
  title,
  description: project.summary,
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title,
    description: project.summary,
    images: [{ url: PROFILE.website + project.image, width: 1280, height: 800, alt: project.imageAlt }],
  },
};

export default function Page() {
  return <CaseStudy />;
}
