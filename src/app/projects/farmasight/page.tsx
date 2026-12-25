import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const title = "FarmaSight · Pharmacy stock planning | Ibra Khalid Londang";
const description = "A Health track Top 10 hackathon project. I wrote the proposal and designed a pharmacy stock planning prototype, with field data for five medicines and synthetic inventory for the demo.";
const cover = "/projects/farmasight-cover.webp";
const caseUrl = "https://ibrakhalid.dev/projects/farmasight/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: caseUrl },
  openGraph: {
    type: "article",
    title,
    description,
    url: caseUrl,
    images: [{
      url: "https://ibrakhalid.dev" + cover,
      width: 1600,
      height: 1000,
      alt: "FarmaSight’s demand chart and suggested order in a simulated pharmacy inventory",
    }],
  },
};

export default function Page() {
  return <CaseStudy cover={cover} />;
}
