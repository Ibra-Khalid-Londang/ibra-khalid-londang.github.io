import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const caseUrl = "https://ibrakhalid.dev/projects/siwowok/";
const title = "SiWowok · Full-stack Rust finance & WhatsApp AI case study | Ibra Khalid Londang";
const description =
  "A lightweight multi-device personal finance manager powered by Rust, Axum, SQLite, Tauri v2, and a 24/7 WhatsApp AI bot with offline-first sync and zero-retention receipt OCR.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: caseUrl },
  openGraph: {
    type: "article",
    title,
    description,
    url: caseUrl,
    images: [
      {
        url: "https://ibrakhalid.dev/projects/siwowok-cover.webp",
        width: 1280,
        height: 800,
        alt: "SiWowok multi-device product showcase across Web, Tablet, Mobile, and Smartwatch in Crystal Glass, Velvet Violet, and Clean Minimal themes",
      },
    ],
  },
};

export default function Page() {
  return <CaseStudy />;
}
