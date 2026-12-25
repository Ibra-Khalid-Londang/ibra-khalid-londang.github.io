"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { CaseNavigation, CaseFooter } from "@/components/CaseNavigation";
import { ArrowUpRight, Download, ShieldCheck, Smartphone, Sparkles, WifiOff } from "lucide-react";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { SiWowokShowcase } from "./SiWowokShowcase";

const CORE_FEATURES = [
  {
    title: "Natural-language & multi-item chat",
    body: "Parses casual Indonesian phrasing and shorthand amounts (rb, juta, gocap, setengah juta), multiple items in a single message, and wallet-to-wallet transfers via WhatsApp or in-app chat.",
  },
  {
    title: "Mandatory confirmation & draft queue",
    body: "Transactions never deduct balances before user approval. Drafts support revisions and safe queue handling so accidental logs stay out of the ledger.",
  },
  {
    title: "Zero-retention receipt OCR",
    body: "Receipt photos are processed directly in server RAM with multimodal AI and immediately discarded without ever being written to disk.",
  },
  {
    title: "Offline-first & auto-sync",
    body: "Works fully offline with IndexedDB (Dexie.js). Queued mutations automatically reconcile with the Rust server (/api/sync) once connectivity returns.",
  },
  {
    title: "Multi-user auth, analytics & exports",
    body: "Secured with WhatsApp OTP + JWT authentication, per-user default wallets, server-side analytics, CSV/Excel exports (UTF-8 BOM with formula-injection protection), and print-ready PDF reports.",
  },
  {
    title: "Automatic APK update checks",
    body: "The Rust endpoint (/api/app/version) checks GitHub Releases for newer builds and triggers direct downloads through the native Android bridge.",
  },
];

const ARCHITECTURE_ROWS = [
  {
    layer: "Core Backend",
    tech: "Rust, Axum, Tokio, SQLx",
    role: "Main ledger API engine, OTP/JWT authentication, offline sync, AI parser and guardrails, and financial analytics.",
  },
  {
    layer: "Database",
    tech: "SQLite (WAL Mode)",
    role: "Lightweight high-performance local storage with prepared statements for safe concurrent access.",
  },
  {
    layer: "AI & Vision",
    tech: "Gemini Interactions API (gemini-3.5-flash-lite + automatic fallback)",
    role: "Natural-language transaction extraction, real-time WIB balance Q&A, and zero-retention receipt OCR over HTTP/2 pooling.",
  },
  {
    layer: "Frontend & PWA",
    tech: "React, TypeScript, Vite, Tailwind CSS v4, Dexie.js",
    role: "Adaptive cross-device interface with offline-first IndexedDB storage packed into a ~122 kB gzipped bundle.",
  },
  {
    layer: "Mobile Native",
    tech: "Tauri v2 (Rust + Android WebView + Kotlin MainActivity)",
    role: "Packages the app as a signed ~6 MB ARM64 Android APK with native WindowInsetsCompat and external URL bridge.",
  },
  {
    layer: "WhatsApp Bridge",
    tech: "Node.js, Baileys",
    role: "24/7 WhatsApp Web session integration, OTP delivery, and modern WhatsApp LID addressing support.",
  },
  {
    layer: "Infrastructure & CI/CD",
    tech: "Docker (multi-stage + BuildKit), Docker Compose, Caddy, Azure VM, GitHub Actions",
    role: "Automated Azure deployment (Indonesia Central), CI running 25 Rust tests, and signed APK releases via GitFlow.",
  },
];

export default function SiWowokCaseStudy() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:px-10">
      <CaseNavigation id="siwowok" />

      <article>
        {/* Header */}
        <header className="grid items-center gap-8 border-b border-rule py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <div className="mt-4 flex items-center gap-4">
              <img
                src="/siwowok/app-icon.webp"
                alt={t("SiWowok app icon")}
                width={512}
                height={512}
                className="h-16 w-16 shrink-0 rounded-2xl border border-rule object-cover shadow-lg sm:h-[72px] sm:w-[72px]"
              />
              <h1 className="text-5xl font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                SiWowok
              </h1>
            </div>
            <p className="mt-5 max-w-md text-xl font-medium leading-snug text-ink sm:text-2xl">
              {t("Log expenses straight from WhatsApp, backed by a lightweight Rust engine.")}
            </p>
            <p className="mt-3 max-w-md leading-relaxed text-muted">
              {t("SiWowok (\"Wok\") is a multi-device personal finance manager spanning Web/PWA, Android APK, desktop, tablet, and smartwatch. Send a casual message like \"35rb makan siang\" or a receipt photo in WhatsApp, and it parses, categorizes, calculates balances, and syncs across devices in real time or offline-first.")}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#device-showcase"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-canvas hover:bg-accent"
              >
                {t("View app screens")} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/Ibra-Khalid-Londang/SiWowok"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule bg-surface px-4 text-sm font-medium text-ink hover:border-accent"
              >
                {t("GitHub repository")} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/Ibra-Khalid-Londang/SiWowok/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule bg-surface px-4 text-sm font-medium text-accent hover:border-accent"
              >
                <Download size={15} aria-hidden="true" /> {t("Download Android APK")}
              </a>
            </div>
          </div>

          <ImageLink href="/siwowok/showcase-16x9.webp" caption={t("SiWowok across four devices")}>
            <img
              src="/siwowok/showcase-16x9.webp"
              alt={t("SiWowok multi-device product showcase across Web, Tablet, Mobile, and Smartwatch in Crystal Glass, Velvet Violet, and Clean Minimal themes")}
              width={1920}
              height={1080}
              className="aspect-[16/9] w-full rounded-xl border border-rule bg-canvas object-cover"
            />
          </ImageLink>
        </header>

        {/* Footprint & Reliability Metrics */}
        <section
          aria-label={t("Key technical metrics")}
          className="grid grid-cols-2 gap-6 border-b border-rule py-8 sm:grid-cols-4 sm:py-10"
        >
          <div>
            <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
              ~6 MB
            </p>
            <p className="mt-1.5 text-sm text-muted">{t("Signed ARM64 Android APK")}</p>
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
              ~122 kB
            </p>
            <p className="mt-1.5 text-sm text-muted">{t("Gzipped web bundle")}</p>
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
              25
            </p>
            <p className="mt-1.5 text-sm text-muted">{t("Rust unit & integration tests")}</p>
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
              0 B
            </p>
            <p className="mt-1.5 text-sm text-muted">{t("Disk retention for receipt images")}</p>
          </div>
        </section>

        <SiWowokShowcase />

        {/* Product & UI/UX Direction */}
        <section
          aria-labelledby="product-ux-title"
          className="grid gap-8 border-b border-rule py-9 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12"
        >
          <div>
            <h2 id="product-ux-title" className="text-2xl font-semibold tracking-tight">
              {t("Product & UI/UX direction")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t("Designed as a relaxed, fast personal treasurer that removes manual bookkeeping friction by meeting users inside WhatsApp.")}
            </p>
            <figure className="mt-5 flex items-center gap-4 rounded-xl border border-rule bg-surface p-4">
              <img
                src="/siwowok/app-icon.webp"
                alt={t("SiWowok custom wallet and Rust-toned gear app icon")}
                width={512}
                height={512}
                className="h-[88px] w-[88px] shrink-0 rounded-2xl border border-rule object-cover"
              />
              <figcaption className="text-xs leading-relaxed text-muted">
                <strong className="block text-sm font-semibold text-ink">{t("App icon identity")}</strong>
                {t("Pairs a leather-fold wallet mark with a brushed Rust-toned gear to reflect speed and lightweight engineering.")}
              </figcaption>
            </figure>
          </div>
          <div className="space-y-4 leading-relaxed text-muted">
            <p>
              {t("The interface uses a subtle")} <strong className="text-ink">Liquid Glass
              (Glassmorphism)</strong> {t("aesthetic with fine grain texture, adapting cleanly from a")} <strong className="text-ink">{t("12-column Bento Grid")}</strong> {t("on desktop to a full-screen")} <strong className="text-ink">{t("Curved-Notch Floating Dock")}</strong> {t("on mobile and a compact")}{" "}
              <strong className="text-ink">{t("Smartwatch layout (<= 280px)")}</strong>.
            </p>
            <p>
              {t("Users can switch between three built-in themes (")}<em>Crystal Glass</em>,{" "}
              <em>Clean Minimal</em>{t(", and")} <em>Velvet Violet</em>{t("), each supporting both light and dark modes, alongside")}{" "}
              <strong className="text-ink">{t("22+ Indonesian bank and e-wallet icons")}</strong>{" "}
              {t("(BCA, BRI, BSI, DANA, OVO, ShopeePay, SeaBank, and more). Custom iconography pairs a modern wallet mark with Rust-toned gear accents to signal speed and reliability.")}
            </p>
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          aria-labelledby="features-title"
          className="border-b border-rule py-9 sm:py-12"
        >
          <h2 id="features-title" className="text-2xl font-semibold tracking-tight">
            {t("Core capabilities")}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-rule bg-surface p-5"
              >
                <h3 className="text-base font-semibold text-ink">{t(feature.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(feature.body)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture & Stack Table */}
        <section
          aria-labelledby="architecture-title"
          className="border-b border-rule py-9 sm:py-12"
        >
          <h2 id="architecture-title" className="text-2xl font-semibold tracking-tight">
            {t("Architecture & stack")}
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-rule">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="border-b border-rule bg-surface">
                <tr>
                  <th className="px-4 py-3 font-semibold text-accent">{t("Layer")}</th>
                  <th className="px-4 py-3 font-semibold text-ink">
                    {t("Technologies & tools")}
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink">{t("Role")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ARCHITECTURE_ROWS.map((row) => (
                  <tr key={row.layer} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink">
                      {t(row.layer)}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs leading-relaxed text-accent">
                      {t(row.tech)}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-muted">{t(row.role)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Highlights */}
        <section
          aria-labelledby="highlights-title"
          className="border-b border-rule py-9 sm:py-12"
        >
          <h2 id="highlights-title" className="text-2xl font-semibold tracking-tight">
            {t("Engineering highlights")}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-rule bg-surface p-5">
              <div className="flex items-center gap-2 text-accent">
                <Smartphone size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-ink">
                  {t("Lightweight & efficient")}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t("Backend built in Rust (~48% of the repository), frontend compressed to ~122 kB gzip, and a signed Tauri v2 Android APK weighing only ~6 MB.")}
              </p>
            </div>
            <div className="rounded-xl border border-rule bg-surface p-5">
              <div className="flex items-center gap-2 text-accent">
                <ShieldCheck size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-ink">{t("Layered security")}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t("WhatsApp OTP + JWT authentication, rate limiting, OWASP HTTP security headers, SQLite prepared statements against SQL injection, and zero-retention receipt image handling.")}
              </p>
            </div>
            <div className="rounded-xl border border-rule bg-surface p-5">
              <div className="flex items-center gap-2 text-accent">
                <Sparkles size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-ink">{t("AI reliability")}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t("Combines real-time financial context from SQLite, HTTP/2 connection pooling, multi-model fallback, and deterministic Rust guardrails for accurate ~1 to 2s responses without hallucinations.")}
              </p>
            </div>
            <div className="rounded-xl border border-rule bg-surface p-5">
              <div className="flex items-center gap-2 text-accent">
                <WifiOff size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-ink">
                  {t("End-to-end SDLC & GitFlow")}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t("Built from architecture design and automated testing (25 Rust tests) through GitFlow branch management to 24/7 production deployment on Azure VM.")}
              </p>
            </div>
          </div>
        </section>

        <ProjectTechnologies id="siwowok" />
      </article>
      <CaseFooter id="siwowok" />
    </main>
  );
}
