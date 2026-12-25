"use client";

import { useReducedMotion } from "./useReducedMotion";
import { useLanguage } from "@/components/Preferences";
import React, { Component, useRef, useState } from "react";
import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { Mail, Copy, Check, ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const WarpFieldBackground = dynamic(
  () =>
    import("@designcodeio/threeui/components/WarpFieldBackground").then(
      (mod) => mod.WarpFieldBackground
    ),
  { ssr: false }
);

class Contact3DBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function ContactSection() {
  const { t } = useLanguage();
  const [reason, setReason] = useState("General inquiry");
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const contact = useRef<HTMLElement>(null);
  const visible = useInView(contact, { margin: "120px" });
  const reduced = useReducedMotion();
  const show3D = visible && !reduced && typeof WebGL2RenderingContext !== "undefined";

  const copyEmail = async () => {
    try {
      setFailed(false);
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
      setCopied(false);
    }
  };

  return (
    <section
      ref={contact}
      id="contact"
      className="relative overflow-hidden border-t border-line bg-canvas py-16 sm:py-20"
    >
      {show3D && (
        <Contact3DBoundary>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 grayscale-[80%]"
          >
            <WarpFieldBackground
              className="relative h-full w-full [&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:size-full"
              variant="streaks"
              speed={0.65}
              streakOpacity={0.34}
              tileOpacity={0.2}
              saturation={0}
              brightness={1.05}
            />
            <div className="absolute inset-0 bg-canvas/45" />
          </div>
        </Contact3DBoundary>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="rounded-2xl border border-line bg-surface/95 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-medium text-accent">{t("Contact")}</p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t("Let's build something together")}
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted">
                {t("Available for freelance projects, full-stack web or mobile builds, and computer vision collaborations.")}
              </p>

              <label className="mt-5 block text-sm text-copy">{t("Email subject")}
                <select value={reason} onChange={event => setReason(event.target.value)} className="mt-2 block min-h-11 w-full max-w-sm rounded-lg border border-rule bg-raised px-3 text-base text-ink">
                  <option value="General inquiry">{t("General inquiry")}</option>
                  <option value="Discuss a freelance project">{t("Discuss a freelance project")}</option>
                  <option value="Invite me to collaborate">{t("Invite me to collaborate")}</option>
                </select>
              </label>
              {failed && <p role="alert" className="mt-3 break-words text-sm">{t("Couldn’t copy automatically. Select this address to copy it manually:")} <span className="select-all">{PROFILE.email}</span></p>}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(t(reason))}`}
                  className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t("Send email")}
                </a>

                <button
                  type="button"
                  aria-live="polite" onClick={copyEmail}
                  className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-rule"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{t("Email copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                      <span>{t("Copy email")}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvPath}
                  download
                  className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-rule"
                >
                  <Download className="h-4 w-4 text-muted" aria-hidden="true" />
                  {t("Download CV")}
                </a>
              </div>
            </div>

            <div className="divide-y divide-line rounded-xl border border-line bg-canvas px-5">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-muted">Email</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all font-mono text-xs text-ink hover:text-accent sm:text-sm"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-muted">{t("Location")}</span>
                <span className="text-xs text-ink sm:text-sm">
                  {PROFILE.location}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-muted">{t("Profiles")}</span>
                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-accent hover:text-ink sm:text-sm"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-muted hover:text-ink sm:text-sm"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="relative z-10 mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 pt-6 text-xs text-muted sm:flex-row sm:px-6">
        <p>{PROFILE.name}{t(", Software Developer")}</p>
        <p className="font-mono">{PROFILE.website}</p>
      </footer>
    </section>
  );
}
