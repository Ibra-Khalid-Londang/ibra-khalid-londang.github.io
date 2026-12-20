"use client";

import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Camera,
  History,
  Download,
  Laptop,
  MessageSquare,
  Moon,
  Send,
  Smartphone,
  Sun,
  Tablet,
  Wallet,
  Watch,
} from "lucide-react";

type DeviceId = "all" | "web" | "tablet" | "mobile" | "watch";
type ThemeId = "crystal" | "minimal" | "violet";
type ModeId = "dark" | "light";

interface ThemePalette {
  label: string;
  surface: string;
  card: string;
  cardBorder: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  pillBg: string;
  stageGlow: string;
  dockBg: string;
  inputBg: string;
}

const THEME_PALETTES: Record<ThemeId, Record<ModeId, ThemePalette>> = {
  crystal: {
    dark: {
      label: "Crystal Glass · Dark",
      surface: "linear-gradient(150deg, #070B14 0%, #0D1528 52%, #09101E 100%)",
      card: "rgba(255, 255, 255, 0.06)",
      cardBorder: "rgba(147, 197, 253, 0.22)",
      text: "#F5F8FF",
      muted: "#9FB0D1",
      accent: "#3B82F6",
      accentSoft: "rgba(59, 130, 246, 0.2)",
      accentText: "#FFFFFF",
      pillBg: "rgba(255, 255, 255, 0.08)",
      stageGlow: "radial-gradient(65% 55% at 50% 45%, rgba(59, 130, 246, 0.22), transparent 72%)",
      dockBg: "rgba(12, 18, 32, 0.85)",
      inputBg: "rgba(255, 255, 255, 0.06)",
    },
    light: {
      label: "Crystal Glass · Light",
      surface: "linear-gradient(150deg, #EEF4FF 0%, #E2ECFF 52%, #F5F9FF 100%)",
      card: "rgba(255, 255, 255, 0.72)",
      cardBorder: "rgba(59, 130, 246, 0.22)",
      text: "#0F172A",
      muted: "#4A5D82",
      accent: "#2563EB",
      accentSoft: "rgba(37, 99, 235, 0.14)",
      accentText: "#FFFFFF",
      pillBg: "rgba(37, 99, 235, 0.09)",
      stageGlow: "radial-gradient(65% 55% at 50% 45%, rgba(96, 165, 250, 0.22), transparent 72%)",
      dockBg: "rgba(255, 255, 255, 0.88)",
      inputBg: "rgba(255, 255, 255, 0.82)",
    },
  },
  minimal: {
    dark: {
      label: "Clean Minimal · Dark",
      surface: "linear-gradient(160deg, #111317 0%, #161A20 100%)",
      card: "rgba(255, 255, 255, 0.05)",
      cardBorder: "rgba(255, 255, 255, 0.12)",
      text: "#F4F5F7",
      muted: "#9AA2AE",
      accent: "#F4F5F7",
      accentSoft: "rgba(244, 245, 247, 0.12)",
      accentText: "#111317",
      pillBg: "rgba(255, 255, 255, 0.07)",
      stageGlow: "radial-gradient(65% 55% at 50% 45%, rgba(226, 232, 240, 0.14), transparent 72%)",
      dockBg: "rgba(20, 23, 28, 0.92)",
      inputBg: "rgba(255, 255, 255, 0.06)",
    },
    light: {
      label: "Clean Minimal · Light",
      surface: "linear-gradient(160deg, #F6F8FC 0%, #EEF2F7 100%)",
      card: "#FFFFFF",
      cardBorder: "rgba(15, 23, 42, 0.1)",
      text: "#0F172A",
      muted: "#5B6678",
      accent: "#111827",
      accentSoft: "rgba(17, 24, 39, 0.08)",
      accentText: "#FFFFFF",
      pillBg: "rgba(15, 23, 42, 0.06)",
      stageGlow: "radial-gradient(65% 55% at 50% 45%, rgba(203, 213, 225, 0.2), transparent 72%)",
      dockBg: "rgba(255, 255, 255, 0.94)",
      inputBg: "#F1F4F9",
    },
  },
  violet: {
    dark: {
      label: "Velvet Violet · Dark",
      surface: "linear-gradient(150deg, #0D0817 0%, #1B1033 52%, #110A21 100%)",
      card: "rgba(255, 255, 255, 0.06)",
      cardBorder: "rgba(192, 132, 252, 0.26)",
      text: "#F8F5FF",
      muted: "#B8A6D9",
      accent: "#9333EA",
      accentSoft: "rgba(147, 51, 234, 0.24)",
      accentText: "#FFFFFF",
      pillBg: "rgba(192, 132, 252, 0.12)",
      stageGlow: "radial-gradient(65% 55% at 50% 45%, rgba(168, 85, 247, 0.24), transparent 72%)",
      dockBg: "rgba(24, 14, 44, 0.88)",
      inputBg: "rgba(255, 255, 255, 0.06)",
    },
    light: {
      label: "Velvet Violet · Light",
      surface: "linear-gradient(150deg, #F6F0FF 0%, #EDE3FF 52%, #FAF7FF 100%)",
      card: "rgba(255, 255, 255, 0.78)",
      cardBorder: "rgba(147, 51, 234, 0.2)",
      text: "#1E1033",
      muted: "#6B5294",
      accent: "#7E22CE",
      accentSoft: "rgba(126, 34, 206, 0.12)",
      accentText: "#FFFFFF",
      pillBg: "rgba(126, 34, 206, 0.09)",
      stageGlow: "radial-gradient(65% 55% at 50% 45%, rgba(192, 132, 252, 0.24), transparent 72%)",
      dockBg: "rgba(255, 255, 255, 0.9)",
      inputBg: "rgba(255, 255, 255, 0.85)",
    },
  },
};

const REAL_THEME_SHOTS: Partial<Record<`${ThemeId}-${ModeId}`, { src: string; alt: string }>> = {
  "crystal-dark": {
    src: "/siwowok/theme-crystal-glass.webp",
    alt: "SiWowok Crystal Glass Dark mobile dashboard screenshot",
  },
  "minimal-light": {
    src: "/siwowok/theme-clean-minimal.webp",
    alt: "SiWowok Clean Minimal Light mobile dashboard screenshot",
  },
  "violet-dark": {
    src: "/siwowok/theme-velvet-violet.webp",
    alt: "SiWowok Velvet Violet Dark mobile dashboard screenshot",
  },
};

const WALLETS = [
  { name: "Tunai", amount: "Rp100", badge: "Rp", color: "#059669" },
  { name: "ShopeePay", amount: "Rp100", badge: "SP", color: "#EA580C" },
  { name: "Bank BSI", amount: "Rp186.000", badge: "BSI", color: "#0D9488" },
  { name: "Bank Jago", amount: "Rp0", badge: "JG", color: "#D97706" },
  { name: "DANA", amount: "Rp0", badge: "DN", color: "#0284C7" },
  { name: "OVO", amount: "Rp0", badge: "OV", color: "#7C3AED" },
  { name: "GoPay", amount: "Rp0", badge: "GP", color: "#00AED6" },
];

const DEVICE_TABS: { id: DeviceId; label: string; icon: typeof Laptop; caption: string }[] = [
  {
    id: "all",
    label: "All devices",
    icon: Laptop,
    caption: "One Rust API and offline-first React UI adapting smoothly across Desktop Web, Tablet, Mobile APK, and Smartwatch.",
  },
  {
    id: "web",
    label: "Web / Desktop",
    icon: Laptop,
    caption: "12-column Bento Grid layout placing combined balance, quick actions, 7 wallets, and live Wowok AI side by side.",
  },
  {
    id: "tablet",
    label: "Tablet",
    icon: Tablet,
    caption: "Adaptive split-pane view pairing wallet cards on the left with the Gemini AI assistant and receipt OCR on the right.",
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
    caption: "Full-screen Tauri v2 Android APK (~6 MB) with a curved-notch floating dock and native WindowInsetsCompat spacing.",
  },
  {
    id: "watch",
    label: "Smartwatch",
    icon: Watch,
    caption: "Ultra-compact layout (<= 280px) designed for instant balance checks and one-tap expense logging from the wrist.",
  },
];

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

function DesktopFrame({ palette, expanded }: { palette: ThemePalette; expanded: boolean }) {
  return (
    <div className={`w-full overflow-hidden rounded-xl border border-[#2D313D] bg-[#0F1115] shadow-2xl ${expanded ? "max-w-4xl" : ""}`}>
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-[#232630] bg-[#14161C] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F4B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F4B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D2B48C]/75" />
        </div>
        <span className="rounded bg-[#0B0C0F] px-2.5 py-0.5 font-mono text-[10px] text-[#8C919B]">
          48.193.41.5 · 12-col Bento
        </span>
        <span className="font-mono text-[10px] text-[#D2B48C]">{palette.label}</span>
      </div>

      {/* App body */}
      <div className="p-3.5 sm:p-4" style={{ background: palette.surface, color: palette.text }}>
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/siwowok/app-icon.webp"
              alt="SiWowok icon"
              width={24}
              height={24}
              className="h-6 w-6 rounded-md object-cover"
            />
            <span className="text-xs font-semibold">Halo, Lord Ibra</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px]"
              style={{ background: palette.pillBg, color: palette.muted }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              SQLite WAL
            </span>
          </div>
        </div>

        {/* 12-col Bento Grid */}
        <div className="grid grid-cols-12 gap-2.5">
          {/* Left 8 cols */}
          <div className="col-span-12 space-y-2.5 sm:col-span-8">
            <div className="grid grid-cols-12 gap-2.5">
              {/* Total balance */}
              <div
                className="col-span-7 rounded-xl border p-3 backdrop-blur-md"
                style={{ background: palette.card, borderColor: palette.cardBorder }}
              >
                <div className="flex items-center justify-between text-[10px]" style={{ color: palette.muted }}>
                  <span>Total Saldo</span>
                  <span>Des 2026</span>
                </div>
                <p className="mt-1.5 text-lg font-bold tracking-tight sm:text-xl">Rp186.200</p>
                <div className="mt-2 h-1 w-full rounded-full" style={{ background: palette.accentSoft }}>
                  <div className="h-full w-3/4 rounded-full" style={{ background: palette.accent }} />
                </div>
                <div className="mt-2 flex items-center gap-3 text-[9px]" style={{ color: palette.muted }}>
                  <span className="text-emerald-400">↙ Rp186.200</span>
                  <span className="text-rose-400">↗ Rp0</span>
                </div>
              </div>

              {/* Quick actions */}
              <div
                className="col-span-5 grid grid-cols-2 gap-1.5 rounded-xl border p-2 backdrop-blur-md"
                style={{ background: palette.card, borderColor: palette.cardBorder }}
              >
                {[
                  { label: "Keluar", icon: ArrowUpRight, primary: false },
                  { label: "Masuk", icon: ArrowDownLeft, primary: false },
                  { label: "Transfer", icon: ArrowLeftRight, primary: false },
                  { label: "Wowok AI", icon: MessageSquare, primary: true },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <div
                      key={action.label}
                      className="flex flex-col items-center justify-center rounded-lg px-1 py-1.5 text-[9px] font-medium"
                      style={{
                        background: action.primary ? palette.accent : palette.pillBg,
                        color: action.primary ? palette.accentText : palette.text,
                      }}
                    >
                      <Icon size={11} aria-hidden="true" />
                      <span className="mt-0.5 truncate">{action.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wallets grid */}
            <div
              className="rounded-xl border p-3 backdrop-blur-md"
              style={{ background: palette.card, borderColor: palette.cardBorder }}
            >
              <div className="mb-2 flex items-center justify-between text-[10px]">
                <span className="font-semibold">Dompet Saya (7)</span>
                <span style={{ color: palette.muted }}>Bank · E-Wallet · Tunai</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {WALLETS.slice(0, expanded ? 7 : 4).map((w) => (
                  <div
                    key={w.name}
                    className="rounded-lg border p-2"
                    style={{ background: palette.inputBg, borderColor: palette.cardBorder }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-[7px] font-bold text-white"
                        style={{ background: w.color }}
                      >
                        {w.badge}
                      </span>
                      <span className="truncate text-[9px] font-medium">{w.name}</span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] font-semibold">{w.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 cols: Wowok AI Panel */}
          <div
            className="col-span-12 flex flex-col justify-between rounded-xl border p-3 backdrop-blur-md sm:col-span-4"
            style={{ background: palette.card, borderColor: palette.cardBorder }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold">Wowok AI</span>
                <span
                  className="rounded-full px-1.5 py-0.5 font-mono text-[8px]"
                  style={{ background: palette.accentSoft, color: palette.text }}
                >
                  Gemini
                </span>
              </div>
              <div className="mt-2 space-y-1.5 text-[9px] leading-snug">
                <div className="ml-auto w-[85%] rounded-lg px-2 py-1.5" style={{ background: palette.accent, color: palette.accentText }}>
                  Cek saldo &amp; tambah shopeepay 100
                </div>
                <div
                  className="rounded-lg border px-2 py-1.5"
                  style={{ background: palette.inputBg, borderColor: palette.cardBorder }}
                >
                  <p className="font-semibold">Total: Rp186.200</p>
                  <p className="mt-0.5" style={{ color: palette.muted }}>
                    Draft: +Rp100 ke ShopeePay. Konfirmasi?
                  </p>
                </div>
              </div>
            </div>
            <div
              className="mt-2.5 flex items-center justify-between rounded-lg border px-2 py-1 text-[9px]"
              style={{ background: palette.inputBg, borderColor: palette.cardBorder, color: palette.muted }}
            >
              <span className="inline-flex items-center gap-1">
                <Camera size={10} aria-hidden="true" />
                Zero-retention OCR
              </span>
              <Send size={10} aria-hidden="true" style={{ color: palette.accent }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabletFrame({ palette, expanded }: { palette: ThemePalette; expanded: boolean }) {
  return (
    <div
      className={`w-full rounded-[1.5rem] border-[5px] border-[#1F232C] bg-[#0B0C0F] p-1 shadow-2xl ${
        expanded ? "max-w-2xl" : "max-w-md"
      }`}
    >
      <div className="overflow-hidden rounded-[1.1rem] p-3" style={{ background: palette.surface, color: palette.text }}>
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <img src="/siwowok/app-icon.webp" alt="SiWowok" width={20} height={20} className="h-5 w-5 rounded object-cover" />
            <span className="text-[11px] font-semibold">SiWowok · Tablet</span>
          </div>
          <span className="font-mono text-[9px]" style={{ color: palette.muted }}>
            Split view
          </span>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-6 space-y-2">
            <div className="rounded-lg border p-2.5" style={{ background: palette.card, borderColor: palette.cardBorder }}>
              <p className="text-[9px]" style={{ color: palette.muted }}>Total Saldo</p>
              <p className="mt-0.5 text-base font-bold">Rp186.200</p>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {WALLETS.slice(0, 4).map((w) => (
                <div
                  key={w.name}
                  className="rounded-lg border p-1.5"
                  style={{ background: palette.inputBg, borderColor: palette.cardBorder }}
                >
                  <p className="truncate text-[8px]" style={{ color: palette.muted }}>{w.name}</p>
                  <p className="font-mono text-[9px] font-semibold">{w.amount}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            className="col-span-6 flex flex-col justify-between rounded-lg border p-2.5"
            style={{ background: palette.card, borderColor: palette.cardBorder }}
          >
            <div>
              <p className="text-[9px] font-semibold">Wowok AI Sync</p>
              <p className="mt-1 rounded p-1.5 text-[8px] leading-relaxed" style={{ background: palette.inputBg, color: palette.muted }}>
                Synced with WhatsApp 24/7. Receipt photos processed in RAM and wiped immediately.
              </p>
            </div>
            <div
              className="mt-2 rounded px-2 py-1 text-center text-[9px] font-medium"
              style={{ background: palette.accent, color: palette.accentText }}
            >
              Catat via AI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileFrame({
  theme,
  mode,
  palette,
  expanded,
}: {
  theme: ThemeId;
  mode: ModeId;
  palette: ThemePalette;
  expanded: boolean;
}) {
  const realShot = REAL_THEME_SHOTS[`${theme}-${mode}`];

  return (
    <div className="flex flex-col items-center">
      <div
        className={`overflow-hidden rounded-[2rem] border-[5px] border-[#1F232C] bg-[#0B0C0F] p-1 shadow-2xl ${
          expanded ? "w-[260px]" : "w-[178px]"
        }`}
      >
        {realShot ? (
          <img
            src={realShot.src}
            alt={realShot.alt}
            width={719}
            height={1600}
            className="aspect-[719/1600] w-full rounded-[1.55rem] object-cover object-top"
          />
        ) : (
          <div
            className="relative flex aspect-[719/1600] w-full flex-col justify-between overflow-hidden rounded-[1.55rem] p-3"
            style={{ background: palette.surface, color: palette.text }}
          >
            <div>
              <div className="mx-auto mb-2.5 h-3 w-14 rounded-full bg-black/40" />
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold">Halo, Lord Ibra</span>
                {mode === "dark" ? <Sun size={11} aria-hidden="true" /> : <Moon size={11} aria-hidden="true" />}
              </div>
              <div
                className="mt-2.5 rounded-xl border p-2.5 backdrop-blur-md"
                style={{ background: palette.card, borderColor: palette.cardBorder }}
              >
                <p className="text-[9px]" style={{ color: palette.muted }}>Total Saldo</p>
                <p className="mt-1 text-lg font-bold">Rp186.200</p>
                <div className="mt-1.5 h-1 rounded-full" style={{ background: palette.accent }} />
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {["Keluar", "Masuk", "Transfer", "Wowok AI"].map((label, idx) => (
                  <div
                    key={label}
                    className="rounded-lg border py-2 text-center text-[9px] font-medium"
                    style={{
                      background: idx === 3 ? palette.accent : palette.card,
                      borderColor: palette.cardBorder,
                      color: idx === 3 ? palette.accentText : palette.text,
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {WALLETS.slice(0, 4).map((w) => (
                  <div
                    key={w.name}
                    className="rounded-lg border p-2"
                    style={{ background: palette.card, borderColor: palette.cardBorder }}
                  >
                    <p className="truncate text-[8px]" style={{ color: palette.muted }}>{w.name}</p>
                    <p className="font-mono text-[9px] font-semibold">{w.amount}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Curved-Notch Floating Dock */}
            <div
              className="flex items-center justify-around rounded-full border px-2 py-2 backdrop-blur-md"
              style={{ background: palette.dockBg, borderColor: palette.cardBorder }}
            >
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                style={{ background: palette.accent, color: palette.accentText }}
              >
                <Wallet size={12} aria-hidden="true" />
              </span>
              <MessageSquare size={12} aria-hidden="true" style={{ color: palette.muted }} />
              <History size={12} aria-hidden="true" style={{ color: palette.muted }} />
              <Download size={12} aria-hidden="true" style={{ color: palette.muted }} />
            </div>
          </div>
        )}
      </div>
      <span className="mt-2 font-mono text-[10px] text-[#8C919B]">
        {realShot ? "Real APK capture" : "Interactive theme preview"}
      </span>
    </div>
  );
}

function WatchFrame({ palette, expanded }: { palette: ThemePalette; expanded: boolean }) {
  return (
    <div className="flex flex-col items-center">
      {/* Top lug */}
      <div className="h-3.5 w-16 rounded-t-md border border-b-0 border-[#2B2F3A] bg-[#161920]" />
      {/* Watch bezel */}
      <div
        className={`relative rounded-[2.2rem] border-[5px] border-[#2B2F3A] bg-[#0B0C0F] p-1.5 shadow-2xl ${
          expanded ? "w-[228px]" : "w-[164px]"
        }`}
      >
        <div
          className="flex aspect-square flex-col items-center justify-between rounded-[1.7rem] p-3 text-center"
          style={{ background: palette.surface, color: palette.text }}
        >
          <div className="flex items-center gap-1.5">
            <img src="/siwowok/app-icon.webp" alt="SiWowok" width={16} height={16} className="h-4 w-4 rounded object-cover" />
            <span className="font-mono text-[8px] uppercase tracking-wider" style={{ color: palette.muted }}>
              &lt;= 280px
            </span>
          </div>
          <div>
            <p className="text-[9px]" style={{ color: palette.muted }}>Saldo</p>
            <p className="mt-0.5 text-lg font-bold tracking-tight sm:text-xl">Rp186.2k</p>
            <span
              className="mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[8px]"
              style={{ background: palette.accentSoft, color: palette.text }}
            >
              +186.2k · -0
            </span>
          </div>
          <div
            className="w-full rounded-full py-1.5 text-[9px] font-semibold"
            style={{ background: palette.accent, color: palette.accentText }}
          >
            Log via AI
          </div>
        </div>
        {/* Side crown */}
        <span className="absolute -right-[8px] top-1/3 h-6 w-1.5 rounded-r bg-[#3A3F4B]" aria-hidden="true" />
      </div>
      {/* Bottom lug */}
      <div className="h-3.5 w-16 rounded-b-md border border-t-0 border-[#2B2F3A] bg-[#161920]" />
      <span className="mt-2 font-mono text-[10px] text-[#8C919B]">Smartwatch mode</span>
    </div>
  );
}

export function SiWowokShowcase() {
  const [device, setDevice] = useState<DeviceId>("all");
  const [theme, setTheme] = useState<ThemeId>("crystal");
  const [mode, setMode] = useState<ModeId>("dark");
  const [selectedShot, setSelectedShot] = useState(ALL_SCREENSHOTS[0]);

  const palette = THEME_PALETTES[theme][mode];
  const activeDeviceInfo = DEVICE_TABS.find((t) => t.id === device) ?? DEVICE_TABS[0];

  return (
    <>
      {/* 1. Multi-device product showcase */}
      <section
        id="device-showcase"
        aria-labelledby="device-showcase-title"
        className="border-b border-[#303239] py-10 sm:py-14"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Adaptive multi-device system</p>
            <h2 id="device-showcase-title" className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
              Multi-device product showcase
            </h2>
          </div>

          {/* Theme + Light/Dark controls */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "crystal", label: "Crystal Glass" },
                { id: "minimal", label: "Clean Minimal" },
                { id: "violet", label: "Velvet Violet" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={theme === t.id}
                onClick={() => setTheme(t.id)}
                className="min-h-10 rounded-lg border border-[#323640] bg-[#0B0C0F] px-3 text-xs font-medium text-[#B4B7BE] hover:border-[#D2B48C] aria-pressed:border-[#D2B48C] aria-pressed:bg-[#D2B48C] aria-pressed:text-[#050506]"
              >
                {t.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
              aria-label={`Switch theme preview to ${mode === "dark" ? "light" : "dark"} mode`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#323640] bg-[#0B0C0F] px-3 text-xs font-medium text-[#F7F6F2] hover:border-[#D2B48C]"
            >
              {mode === "dark" ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
              {mode === "dark" ? "Dark" : "Light"}
            </button>
          </div>
        </div>

        {/* Device selector tabs */}
        <div
          role="group"
          aria-label="Choose device frame"
          className="mt-5 flex flex-wrap gap-2"
        >
          {DEVICE_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={device === tab.id}
                onClick={() => setDevice(tab.id)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#25272E] bg-[#0B0C0F] px-3.5 text-xs font-medium text-[#B4B7BE] hover:border-[#D2B48C] aria-pressed:border-[#F7F6F2] aria-pressed:bg-[#F7F6F2] aria-pressed:text-[#050506]"
              >
                <Icon size={14} aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Showcase stage */}
        <div
          className="relative mt-5 overflow-hidden rounded-2xl border border-[#25272E] bg-[#08090B] p-5 sm:p-8"
          style={{ backgroundImage: palette.stageGlow }}
        >
          {device === "all" && (
            <div className="space-y-8">
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
                <DesktopFrame palette={palette} expanded={false} />
                <div className="flex justify-center">
                  <MobileFrame theme={theme} mode={mode} palette={palette} expanded={false} />
                </div>
              </div>
              <div className="grid items-center justify-items-center gap-6 border-t border-white/10 pt-6 md:grid-cols-[minmax(0,1fr)_auto]">
                <TabletFrame palette={palette} expanded={false} />
                <WatchFrame palette={palette} expanded={false} />
              </div>
            </div>
          )}

          {device === "web" && (
            <div className="flex justify-center">
              <DesktopFrame palette={palette} expanded />
            </div>
          )}

          {device === "tablet" && (
            <div className="flex justify-center">
              <TabletFrame palette={palette} expanded />
            </div>
          )}

          {device === "mobile" && (
            <div className="flex justify-center">
              <MobileFrame theme={theme} mode={mode} palette={palette} expanded />
            </div>
          )}

          {device === "watch" && (
            <div className="flex justify-center py-4">
              <WatchFrame palette={palette} expanded />
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#B4B7BE]">
          <p aria-live="polite">{activeDeviceInfo.caption}</p>
          <a
            href="#real-screenshots"
            className="inline-flex min-h-10 items-center gap-1 text-xs font-medium text-[#D2B48C] hover:underline"
          >
            Jump to real screenshots <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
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
