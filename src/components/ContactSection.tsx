"use client";

import React, { Component, useEffect, useState } from "react";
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
  const [copied, setCopied] = useState(false);
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    try {
      const c = document.createElement("canvas");
      if (c.getContext("webgl2") || c.getContext("webgl")) {
        setShow3D(true);
      }
    } catch {
      setShow3D(false);
    }
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#1C1E24] bg-[#050506] py-16 sm:py-20"
    >
      {show3D && (
        <Contact3DBoundary>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 grayscale-[80%]"
          >
            <WarpFieldBackground
              className="!h-full !w-full !bg-transparent"
              variant="streaks"
              speed={0.65}
              streakOpacity={0.34}
              tileOpacity={0.2}
              saturation={0}
              brightness={1.05}
            />
            <div className="absolute inset-0 bg-[#050506]/45" />
          </div>
        </Contact3DBoundary>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="rounded-2xl border border-[#1C1E24] bg-[#0C0D10]/95 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-medium text-[#D2B48C]">Contact</p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F4F3EF] sm:text-3xl">
                Let&apos;s build something together
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#B4B7BE]">
                Available for freelance projects, full-stack web or mobile
                builds, and computer vision collaborations.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F4F3EF] px-5 py-2.5 text-sm font-semibold text-[#0C0D0F] hover:bg-[#D2B48C]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send email
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#23262D] bg-[#0C0D0F] px-4 py-2.5 text-sm font-medium text-[#F4F3EF] hover:border-[#3A3F4B]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#D2B48C]" aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#B4B7BE]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvPath}
                  download
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#23262D] bg-[#0C0D0F] px-4 py-2.5 text-sm font-medium text-[#F4F3EF] hover:border-[#3A3F4B]"
                >
                  <Download className="h-4 w-4 text-[#B4B7BE]" aria-hidden="true" />
                  CV PDF
                </a>
              </div>
            </div>

            <div className="divide-y divide-[#23262D] rounded-xl border border-[#23262D] bg-[#0C0D0F] px-5">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-[#8C919B]">Email</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs text-[#F4F3EF] hover:text-[#D2B48C] sm:text-sm"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-[#8C919B]">Phone</span>
                <span className="font-mono text-xs text-[#F4F3EF] sm:text-sm">
                  {PROFILE.phone}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-[#8C919B]">Location</span>
                <span className="text-xs text-[#F4F3EF] sm:text-sm">
                  {PROFILE.location}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 py-3.5">
                <span className="text-xs text-[#8C919B]">Profiles</span>
                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#D2B48C] hover:text-[#F4F3EF] sm:text-sm"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#B4B7BE] hover:text-[#F4F3EF] sm:text-sm"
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

      <footer className="relative z-10 mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-[#23262D] px-5 pt-6 text-xs text-[#8C919B] sm:flex-row sm:px-6">
        <p>{PROFILE.name}, Software Developer</p>
        <p className="font-mono">{PROFILE.website}</p>
      </footer>
    </section>
  );
}
