"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Publications", href: "#publications" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#1C1E24] bg-[#050506]/95"
          : "border-b border-transparent bg-[#050506]/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a
          href="#"
          className="text-sm font-semibold tracking-tight text-[#F4F3EF] transition-colors hover:text-[#D2B48C]"
        >
          {PROFILE.shortName}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#B4B7BE] transition-colors hover:text-[#F4F3EF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#23262D] bg-[#14161A] px-3 py-1.5 text-xs font-medium text-[#F4F3EF] hover:border-[#D2B48C]/60"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D2B48C]" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#23262D] px-3 py-1.5 text-xs font-medium text-[#B4B7BE] hover:border-[#3A3F4B] hover:text-[#F4F3EF]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#F4F3EF] px-3.5 py-1.5 text-xs font-semibold text-[#0C0D0F] hover:bg-[#D2B48C]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#23262D] bg-[#14161A] px-3 text-xs font-medium text-[#F4F3EF] lg:hidden"
        >
          {mobileOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#1C1E24] bg-[#050506] px-5 pb-6 pt-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-sm text-[#B4B7BE] hover:bg-[#14161A] hover:text-[#F4F3EF]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#23262D] pt-4">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#23262D] bg-[#14161A] text-xs font-medium text-[#F4F3EF]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D2B48C]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#23262D] bg-[#14161A] text-xs font-medium text-[#B4B7BE]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press col-span-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#F4F3EF] text-xs font-semibold text-[#0C0D0F]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Download CV (PDF)
              </a>
            </div>
          </nav>
        </div>
      )}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : progressScale }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#D2B48C]"
      />
    </header>
  );
}
