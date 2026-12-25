import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const title = "Multi-Server Administration Lab | Ibra Khalid Londang";
const description = "My individual Windows Server and Ubuntu Server coursework, with four original captures of firewall configuration, web hosting setup and Windows client checks.";
const cover = "/projects/sysadmin-cover.webp";
const caseUrl = "https://ibrakhalid.dev/projects/multi-server-infra/";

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
      alt: "A PowerShell firewall rule and a website opened from the lab's Windows client",
    }],
  },
};

export default function Page() {
  return <CaseStudy cover={cover} />;
}
