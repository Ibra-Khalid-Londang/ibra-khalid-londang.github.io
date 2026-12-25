import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const title = "Ethical Hacking Labs · Cybersecurity coursework | Ibra Khalid Londang";
const description = "My ethical hacking coursework, with 19 practical modules and four annotated results from the lab.";
const url = "https://ibrakhalid.dev/projects/ethical-hacking-labs/";
const cover = "/projects/security-labs-cover.webp";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, images: [{ url: "https://ibrakhalid.dev" + cover, width: 1600, height: 1000 }] },
};

export default function Page() {
  return <CaseStudy cover={cover} />;
}
