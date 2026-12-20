import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, ShieldCheck, Smartphone, Sparkles, WifiOff } from "lucide-react";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { SiWowokShowcase } from "./SiWowokShowcase";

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
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:text-white"
        >
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
      </nav>

      <article>
        {/* Header */}
        <header className="grid items-center gap-8 border-b border-[#303239] py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">
              Full-stack Rust · Mobile · AI bot · Dec 2026
            </p>
            <div className="mt-4 flex items-center gap-4">
              <img
                src="/siwowok/app-icon.webp"
                alt="SiWowok app icon"
                width={512}
                height={512}
                className="h-16 w-16 shrink-0 rounded-2xl border border-[#3A352C] object-cover shadow-lg sm:h-[72px] sm:w-[72px]"
              />
              <h1 className="text-5xl font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                SiWowok
              </h1>
            </div>
            <p className="mt-5 max-w-md text-xl font-medium leading-snug text-[#F7F6F2] sm:text-2xl">
              Log expenses straight from WhatsApp, backed by a lightweight Rust engine.
            </p>
            <p className="mt-3 max-w-md leading-relaxed text-[#B4B7BE]">
              SiWowok (&quot;Wok&quot;) is a multi-device personal finance manager spanning
              Web/PWA, Android APK, desktop, tablet, and smartwatch. Send a casual message
              like &quot;35rb makan siang&quot; or a receipt photo in WhatsApp, and it
              parses, categorizes, calculates balances, and syncs across devices in real time
              or offline-first.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="http://48.193.41.5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]"
              >
                Open live web app <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/Ibra-Khalid-Londang/SiWowok"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#323640] bg-[#0B0C0F] px-4 text-sm font-medium text-[#F7F6F2] hover:border-[#D2B48C]"
              >
                GitHub repository <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/Ibra-Khalid-Londang/SiWowok/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#323640] bg-[#0B0C0F] px-4 text-sm font-medium text-[#D2B48C] hover:border-[#D2B48C]"
              >
                <Download size={15} aria-hidden="true" /> Download Android APK
              </a>
            </div>
          </div>

          <figure>
            <img
              src="/siwowok/showcase-16x9.webp"
              alt="SiWowok multi-device product showcase across Web, Tablet, Mobile, and Smartwatch in Crystal Glass, Velvet Violet, and Clean Minimal themes"
              width={1920}
              height={1080}
              className="aspect-[16/9] w-full rounded-xl border border-[#303239] bg-[#08090B] object-cover"
            />
          </figure>
        </header>

        {/* Footprint & Reliability Metrics */}
        <section
          aria-label="Key technical metrics"
          className="grid grid-cols-2 gap-6 border-b border-[#303239] py-8 sm:grid-cols-4 sm:py-10"
        >
          <div>
            <p className="text-3xl font-semibold tracking-tight text-[#D2B48C] sm:text-4xl">
              ~6 MB
            </p>
            <p className="mt-1.5 text-sm text-[#B4B7BE]">Signed ARM64 Android APK</p>
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-[#D2B48C] sm:text-4xl">
              ~122 kB
            </p>
            <p className="mt-1.5 text-sm text-[#B4B7BE]">Gzipped web bundle</p>
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-[#D2B48C] sm:text-4xl">
              25
            </p>
            <p className="mt-1.5 text-sm text-[#B4B7BE]">Rust unit &amp; integration tests</p>
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-[#D2B48C] sm:text-4xl">
              0 B
            </p>
            <p className="mt-1.5 text-sm text-[#B4B7BE]">Disk retention for receipt images</p>
          </div>
        </section>

        <SiWowokShowcase />

        {/* Product & UI/UX Direction */}
        <section
          aria-labelledby="product-ux-title"
          className="grid gap-8 border-b border-[#303239] py-9 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12"
        >
          <div>
            <h2 id="product-ux-title" className="text-2xl font-semibold tracking-tight">
              Product &amp; UI/UX direction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B4B7BE]">
              Designed as a relaxed, fast personal treasurer that removes manual bookkeeping
              friction by meeting users inside WhatsApp.
            </p>
            <figure className="mt-5 flex items-center gap-4 rounded-xl border border-[#25272E] bg-[#0B0C0F] p-4">
              <img
                src="/siwowok/app-icon.webp"
                alt="SiWowok custom wallet and Rust-toned gear app icon"
                width={512}
                height={512}
                className="h-[88px] w-[88px] shrink-0 rounded-2xl border border-[#3A352C] object-cover"
              />
              <figcaption className="text-xs leading-relaxed text-[#B4B7BE]">
                <strong className="block text-sm font-semibold text-[#F7F6F2]">App icon identity</strong>
                Pairs a leather-fold wallet mark with a brushed Rust-toned gear to reflect speed and lightweight engineering.
              </figcaption>
            </figure>
          </div>
          <div className="space-y-4 leading-relaxed text-[#B4B7BE]">
            <p>
              The interface uses a subtle <strong className="text-[#F7F6F2]">Liquid Glass
              (Glassmorphism)</strong> aesthetic with fine grain texture, adapting cleanly
              from a <strong className="text-[#F7F6F2]">12-column Bento Grid</strong> on
              desktop to a full-screen <strong className="text-[#F7F6F2]">Curved-Notch
              Floating Dock</strong> on mobile and a compact{" "}
              <strong className="text-[#F7F6F2]">Smartwatch layout (&lt;= 280px)</strong>.
            </p>
            <p>
              Users can switch between three built-in themes (<em>Crystal Glass</em>,{" "}
              <em>Clean Minimal</em>, and <em>Velvet Violet</em>), each supporting both
              light and dark modes, alongside{" "}
              <strong className="text-[#F7F6F2]">22+ Indonesian bank and e-wallet icons</strong>{" "}
              (BCA, BRI, BSI, DANA, OVO, ShopeePay, SeaBank, and more). Custom iconography
              pairs a modern wallet mark with Rust-toned gear accents to signal speed and
              reliability.
            </p>
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          aria-labelledby="features-title"
          className="border-b border-[#303239] py-9 sm:py-12"
        >
          <h2 id="features-title" className="text-2xl font-semibold tracking-tight">
            Core capabilities
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-[#25272E] bg-[#0B0C0F] p-5"
              >
                <h3 className="text-base font-semibold text-[#F7F6F2]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B7BE]">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture & Stack Table */}
        <section
          aria-labelledby="architecture-title"
          className="border-b border-[#303239] py-9 sm:py-12"
        >
          <h2 id="architecture-title" className="text-2xl font-semibold tracking-tight">
            Architecture &amp; stack
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#25272E]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="border-b border-[#25272E] bg-[#0B0C0F]">
                <tr>
                  <th className="px-4 py-3 font-semibold text-[#D2B48C]">Layer</th>
                  <th className="px-4 py-3 font-semibold text-[#F7F6F2]">
                    Technologies &amp; tools
                  </th>
                  <th className="px-4 py-3 font-semibold text-[#F7F6F2]">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2027]">
                {ARCHITECTURE_ROWS.map((row) => (
                  <tr key={row.layer} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-[#F7F6F2]">
                      {row.layer}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs leading-relaxed text-[#D2B48C]">
                      {row.tech}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#B4B7BE]">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Highlights */}
        <section
          aria-labelledby="highlights-title"
          className="border-b border-[#303239] py-9 sm:py-12"
        >
          <h2 id="highlights-title" className="text-2xl font-semibold tracking-tight">
            Engineering highlights
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#25272E] bg-[#0B0C0F] p-5">
              <div className="flex items-center gap-2 text-[#D2B48C]">
                <Smartphone size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F7F6F2]">
                  Lightweight &amp; efficient
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#B4B7BE]">
                Backend built in Rust (~48% of the repository), frontend compressed to ~122 kB
                gzip, and a signed Tauri v2 Android APK weighing only ~6 MB.
              </p>
            </div>
            <div className="rounded-xl border border-[#25272E] bg-[#0B0C0F] p-5">
              <div className="flex items-center gap-2 text-[#D2B48C]">
                <ShieldCheck size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F7F6F2]">Layered security</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#B4B7BE]">
                WhatsApp OTP + JWT authentication, rate limiting, OWASP HTTP security headers,
                SQLite prepared statements against SQL injection, and zero-retention receipt
                image handling.
              </p>
            </div>
            <div className="rounded-xl border border-[#25272E] bg-[#0B0C0F] p-5">
              <div className="flex items-center gap-2 text-[#D2B48C]">
                <Sparkles size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F7F6F2]">AI reliability</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#B4B7BE]">
                Combines real-time financial context from SQLite, HTTP/2 connection pooling,
                multi-model fallback, and deterministic Rust guardrails for accurate ~1 to 2s
                responses without hallucinations.
              </p>
            </div>
            <div className="rounded-xl border border-[#25272E] bg-[#0B0C0F] p-5">
              <div className="flex items-center gap-2 text-[#D2B48C]">
                <WifiOff size={17} aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F7F6F2]">
                  End-to-end SDLC &amp; GitFlow
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#B4B7BE]">
                Built from architecture design and automated testing (25 Rust tests) through
                GitFlow branch management to 24/7 production deployment on Azure VM.
              </p>
            </div>
          </div>
        </section>

        <ProjectTechnologies id="siwowok" />
      </article>
    </main>
  );
}
