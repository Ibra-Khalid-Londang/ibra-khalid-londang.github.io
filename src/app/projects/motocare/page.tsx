import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const title = "MotoCare · Mobile product design | Ibra Khalid Londang";
const description = "How I helped shape MotoCare and designed the rider experience for a Flutter app combining roadside mechanic requests and everyday motorcycle care in Aceh.";
const caseUrl = "https://ibrakhalid.dev/projects/motocare/";
const cover = "/projects/motocare-cover.webp";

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
      alt: "MotoCare’s home screen and simulated mechanic route",
    }],
  },
};

export default function Page() {
  return <CaseStudy cover={cover} />;
}
