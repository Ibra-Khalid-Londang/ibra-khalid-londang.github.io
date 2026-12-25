import type { Metadata } from "next";
import CaseStudy from "./CaseStudy";

const url = "https://ibrakhalid.dev/projects/laundrykita/";
const cover = "/projects/laundrykita-cover.webp";
const title = "LaundryKita · Laundry pickup and billing | Ibra Khalid Londang";
const description = "A web project for laundry pickup around Politeknik Negeri Lhokseumawe, from booking and weighing to receipts and monthly reporting.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, images: [{ url: "https://ibrakhalid.dev" + cover, width: 1600, height: 1000, alt: "LaundryKita customer and staff screens" }] },
};

export default function Page() {
  return <CaseStudy cover={cover} />;
}
