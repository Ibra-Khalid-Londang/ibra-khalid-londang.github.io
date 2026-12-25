import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const caseUrl = "https://ibrakhalid.dev/projects/gestura/";
const title = "Gestura · ASL fingerspelling case study | Ibra Khalid Londang";
const description =
  "How a team-built webcam app recognizes still handshapes and moving letters. Explore two recorded trials, the model design, and the limits of its 86/88 test result.";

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
      url: "https://ibrakhalid.dev/gestura/landmark-replay.jpg",
      width: 900,
      height: 520,
      alt: "Recorded hand landmarks and fingertip path from a Gestura trial of the letter J",
    }],
  },
};

export default function Page() {
  return <CaseStudy />;
}
