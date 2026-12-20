"use client";

import { useState } from "react";
import { ArrowUpRight, Laptop, Smartphone, Tablet, Watch } from "lucide-react";

type PosterFormat = "landscape" | "portrait";

interface PosterDeviceLegend {
  device: string;
  screen: string;
  theme: string;
  icon: typeof Laptop;
}

const POSTERS: Record<
  PosterFormat,
  {
    label: string;
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
    devices: PosterDeviceLegend[];
  }
> = {
  landscape: {
    label: "Landscape 16:9",
    src: "/siwowok/showcase-16x9.webp",
    width: 1920,
    height: 1080,
    alt: "SiWowok 16:9 multi-device showcase across Web, Tablet, Mobile, and Smartwatch in mixed Light and Dark themes",
    caption: "Four platforms rendered side by side from SiWowok v1.0.8 across Crystal Glass, Velvet Violet, and Clean Minimal themes.",
    devices: [
      { device: "Web (MacBook Pro)", screen: "Home", theme: "Crystal Glass (Dark)", icon: Laptop },
      { device: "Tablet (iPad Pro)", screen: "Wowok AI Chat", theme: "Crystal Glass (Light)", icon: Tablet },
      { device: "Mobile", screen: "Home", theme: "Velvet Violet (Dark)", icon: Smartphone },
      { device: "Smartwatch", screen: "Total Balance", theme: "Clean Minimal (Light)", icon: Watch },
    ],
  },
  portrait: {
    label: "Portrait 9:16",
    src: "/siwowok/showcase-9x16.webp",
    width: 1080,
    height: 1920,
    alt: "SiWowok 9:16 portrait multi-device showcase across Web, Tablet, Mobile, and Smartwatch in mixed Light and Dark themes",
    caption: "Vertical product poster showcasing four distinct screens and Light/Dark theme pairings from SiWowok v1.0.8.",
    devices: [
      { device: "Web (MacBook Pro)", screen: "Home", theme: "Velvet Violet (Dark)", icon: Laptop },
      { device: "Tablet (iPad Pro)", screen: "Reports (CSV/Excel & PDF)", theme: "Clean Minimal (Light)", icon: Tablet },
      { device: "Mobile", screen: "Wowok AI Chat", theme: "Crystal Glass (Light)", icon: Smartphone },
      { device: "Smartwatch", screen: "Total Balance", theme: "Crystal Glass (Dark)", icon: Watch },
    ],
  },
};

const SCREENSHOT_GROUPS = [
  {
    name: "Themes (3 built-in styles · Light & Dark)",
    screens: [
      {
        id: "crystal-dark",
        src: "/siwowok/theme-crystal-glass.webp",
        width: 719,
        height: 1600,
        label: "Crystal Glass (Dark)",
        caption: "Liquid Glass dark dashboard with live balance, Masuk/Keluar summary, quick actions, Indonesian wallet icons, and curved-notch floating dock.",
      },
      {
        id: "minimal-light",
        src: "/siwowok/theme-clean-minimal.webp",
        width: 719,
        height: 1600,
        label: "Clean Minimal (Light)",
        caption: "Light minimal dashboard with privacy eye toggle masking total and wallet balances (Rp ••••••) across crisp white surfaces.",
      },
      {
        id: "violet-dark",
        src: "/siwowok/theme-velvet-violet.webp",
        width: 719,
        height: 1600,
        label: "Velvet Violet (Dark)",
        caption: "Deep violet glassmorphism theme with privacy masking enabled and glowing violet accent controls on the floating dock.",
      },
    ],
  },
  {
    name: "AI Chatbots (In-App & WhatsApp)",
    screens: [
      {
        id: "chat-inapp",
        src: "/siwowok/chat-inapp.webp",
        width: 719,
        height: 1600,
        label: "In-App Wowok AI",
        caption: "Built-in Gemini AI assistant synced with WhatsApp, returning live WIB wallet breakdowns with a camera receipt OCR button (zero disk retention).",
      },
      {
        id: "chat-whatsapp",
        src: "/siwowok/chat-whatsapp.webp",
        width: 757,
        height: 1600,
        label: "WhatsApp Bot (24/7)",
        caption: "Actual WhatsApp chat with Bot Wowok handling casual Indonesian balance queries and drafting a +Rp100 ShopeePay entry awaiting confirmation.",
      },
    ],
  },
];

const ALL_SCREENSHOTS = SCREENSHOT_GROUPS.flatMap((group) => group.screens);

export function SiWowokShowcase() {
  const [format, setFormat] = useState<PosterFormat>("landscape");
  const [selectedShot, setSelectedShot] = useState(ALL_SCREENSHOTS[0]);

  const activePoster = POSTERS[format];

  return (
    <>
      {/* 1. Multi-device showcase posters */}
      <section
        id="device-showcase"
        aria-labelledby="device-showcase-title"
        className="border-b border-[#303239] py-10 sm:py-14"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Web · Tablet · Mobile · Smartwatch</p>
            <h2 id="device-showcase-title" className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
              Multi-device showcase
            </h2>
          </div>

          <div role="group" aria-label="Choose poster format" className="flex flex-wrap gap-2">
            {(["landscape", "portrait"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={format === key}
                onClick={() => setFormat(key)}
                className="min-h-10 rounded-lg border border-[#323640] bg-[#0B0C0F] px-3.5 text-xs font-medium text-[#B4B7BE] hover:border-[#D2B48C] aria-pressed:border-[#F7F6F2] aria-pressed:bg-[#F7F6F2] aria-pressed:text-[#050506]"
              >
                {POSTERS[key].label}
              </button>
            ))}
          </div>
        </div>

        <figure className="mt-6">
          <div className="flex justify-center overflow-hidden rounded-2xl border border-[#25272E] bg-[#08090B] p-3 sm:p-5">
            <img
              key={format}
              src={activePoster.src}
              alt={activePoster.alt}
              width={activePoster.width}
              height={activePoster.height}
              className={
                format === "landscape"
                  ? "aspect-[16/9] w-full rounded-xl object-cover"
                  : "h-auto w-full max-w-md rounded-xl object-contain"
              }
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activePoster.devices.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.device}
                  className="rounded-xl border border-[#25272E] bg-[#0B0C0F] p-3.5"
                >
                  <div className="flex items-center gap-2 text-[#D2B48C]">
                    <Icon size={15} aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#F7F6F2]">{item.device}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#C3C5CA]">{item.screen}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#8C919B]">{item.theme}</p>
                </div>
              );
            })}
          </div>

          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[#B4B7BE]">
            <p aria-live="polite">{activePoster.caption}</p>
            <a
              href={activePoster.src}
              className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#D2B48C] hover:underline"
            >
              Open full-resolution poster <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </section>

      {/* 2. Real screenshots & AI chatbots gallery */}
      <section
        id="real-screenshots"
        aria-labelledby="real-screenshots-title"
        className="scroll-mt-6 border-b border-[#303239] py-10 sm:py-14"
      >
        <h2 id="real-screenshots-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Real app screenshots &amp; AI chatbots
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-[#B4B7BE]">
          Captured directly from the Android app and live WhatsApp bot showing all three
          built-in themes and both AI chat surfaces.
        </p>

        <div className="mt-7 grid gap-6 md:grid-cols-[minmax(17rem,0.85fr)_minmax(0,1.15fr)] md:gap-12">
          <div>
            <label htmlFor="siwowok-screen-select" className="block text-sm font-medium md:hidden">
              Choose a screenshot
            </label>
            <select
              id="siwowok-screen-select"
              value={selectedShot.id}
              onChange={(event) => {
                const next = ALL_SCREENSHOTS.find((shot) => shot.id === event.target.value);
                if (next) setSelectedShot(next);
              }}
              className="mt-2 min-h-11 w-full rounded-md border border-[#45474D] bg-[#161719] px-3 text-base md:hidden"
            >
              {SCREENSHOT_GROUPS.map((group) => (
                <optgroup key={group.name} label={group.name}>
                  {group.screens.map((shot) => (
                    <option key={shot.id} value={shot.id}>
                      {shot.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div className="hidden space-y-5 md:block">
              {SCREENSHOT_GROUPS.map((group) => (
                <fieldset key={group.name} className="min-w-0">
                  <legend className="mb-2 text-sm font-semibold text-[#F7F6F2]">{group.name}</legend>
                  <div className="flex flex-wrap gap-2">
                    {group.screens.map((shot) => (
                      <button
                        key={shot.id}
                        type="button"
                        aria-pressed={shot.id === selectedShot.id}
                        aria-controls="siwowok-screen-preview"
                        onClick={() => setSelectedShot(shot)}
                        className="min-h-11 rounded-lg border border-[#35373D] px-3 text-left text-sm text-[#B4B7BE] hover:border-[#D2B48C] aria-pressed:border-[#D2B48C] aria-pressed:bg-[#D2B48C] aria-pressed:text-[#101112]"
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>

          <figure id="siwowok-screen-preview" className="min-w-0">
            <div className="flex justify-center rounded-xl border border-[#25272E] bg-[#0B0C0F] px-4 py-5 sm:py-6">
              <img
                key={selectedShot.id}
                src={selectedShot.src}
                alt={selectedShot.label}
                width={selectedShot.width}
                height={selectedShot.height}
                className="h-auto w-full max-w-[17.5rem] rounded-2xl border border-[#2D313D] shadow-2xl"
              />
            </div>
            <figcaption className="mt-4">
              <p aria-live="polite" className="max-w-prose text-sm leading-relaxed text-[#C3C5CA]">
                {selectedShot.caption}
              </p>
              <a
                href={selectedShot.src}
                className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm text-[#D2B48C] hover:underline"
              >
                Open full-size screenshot <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>

        {/* Clickable 5-thumbnail strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ALL_SCREENSHOTS.map((shot) => {
            const active = shot.id === selectedShot.id;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSelectedShot(shot)}
                className={`group overflow-hidden rounded-xl border bg-[#0B0C0F] p-2 text-left transition-colors ${
                  active ? "border-[#D2B48C]" : "border-[#25272E] hover:border-[#514838]"
                }`}
              >
                <div className="overflow-hidden rounded-lg bg-[#050506]">
                  <img
                    src={shot.src}
                    alt={shot.label}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    className="aspect-[9/19] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <p
                  className={`mt-2 truncate text-xs font-medium ${
                    active ? "text-[#D2B48C]" : "text-[#B4B7BE]"
                  }`}
                >
                  {shot.label}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
