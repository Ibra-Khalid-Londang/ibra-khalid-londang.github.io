import type { Metadata } from "next";
import "@designcodeio/threeui/style.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ibra Khalid Londang | Software Developer Portfolio",
  description:
    "Software Developer and Informatics Engineering student at Politeknik Negeri Lhokseumawe building web and mobile applications, with a focus on AI, machine learning, computer vision, and UI/UX design.",
  keywords: [
    "Ibra Khalid Londang",
    "Software Developer",
    "Next.js",
    "Laravel",
    "Flutter",
    "AI",
    "Machine Learning",
    "Computer Vision",
    "UI/UX",
    "Portfolio",
  ],
  authors: [{ name: "Ibra Khalid Londang" }],
  openGraph: {
    title: "Ibra Khalid Londang | Software Developer",
    description:
      "Full-stack web, mobile, and computer vision projects. Explore Gestura and FarmaSight, a Health track Top 10 finalist at Play IT! PLUS Hackathon Deeptech 2026.",
    url: "https://ibrakhalid.dev",
    siteName: "Ibra Khalid Londang Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-[#050506] text-[#F7F6F2] antialiased selection:bg-[#D2B48C]/25 selection:text-[#F7F6F2]">
        {children}
      </body>
    </html>
  );
}
