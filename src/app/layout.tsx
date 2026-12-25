import { LanguageProvider } from "@/components/Preferences";
import { BackToTop } from "@/components/BackToTop";
import type { Metadata } from "next";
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
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}' }} />
      </head>
      <body className="bg-canvas text-ink antialiased selection:bg-accent/25 selection:text-ink">
        <LanguageProvider>
          {children}
          <BackToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
