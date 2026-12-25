import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const cover = "/projects/pilihanku-cover.webp";
const title = "PilihanKu · Affiliate product catalog | Ibra Khalid Londang";
const description = "A Laravel catalog I built in 2025. Affiliates share one link, review outbound Shopee clicks and export product performance reports.";
const url = "https://ibrakhalid.dev/projects/pilihanku/";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, images: [{ url: "https://ibrakhalid.dev" + cover, width: 1600, height: 1000, alt: "PilihanKu on desktop and mobile" }] },
};

export default function Page() {
  return <CaseStudy cover={cover} />;
}
