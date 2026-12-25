"use client";

import { useReducedMotion } from "./useReducedMotion";
import { Preferences, useLanguage } from "@/components/Preferences";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { BackToTop } from "./BackToTop";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Publications", href: "#publications" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState("");
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !menu.current?.closest("header")?.contains(event.target)) setMobileOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menu.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [mobileOpen]);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map(link => ({ ...link, section: document.querySelector(link.href) }));
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const visible = sections.filter(({ section }) => {
        return section && section.getBoundingClientRect().top <= 120;
      });
      const last = visible.at(-1);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const paired = last?.href === "#publications" && window.innerWidth >= 1024;
      setActive(atBottom ? "#contact" : paired && location.hash !== "#publications" ? "#achievements" : last?.href ?? "");
    };
    onScroll();
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("resize", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header onClick={event => { if ((event.target as Element).closest("a")) setMobileOpen(false); }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-line bg-canvas/95"
          : "border-b border-transparent bg-canvas/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-3 sm:px-6">
        <a
          href="#"
          className="text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {PROFILE.shortName}
        </a>

        <div className="ml-auto lg:mx-0 xl:hidden"><BackToTop inline /></div>
        <nav aria-label={t("Primary navigation")} className="hidden items-center gap-4 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href} aria-current={active === link.href ? "location" : undefined}
              className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-raised px-3 py-1.5 text-xs font-medium text-ink hover:border-accent/60"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-11 items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-muted hover:border-rule hover:text-ink"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-canvas hover:bg-accent"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {t("View CV")}
          </a>
        </div>

        <Preferences />
        <button
          type="button"
          ref={menu}
          aria-expanded={mobileOpen}
          aria-label={t(mobileOpen ? "Close navigation menu" : "Open navigation menu")}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-raised px-3 text-xs font-medium text-ink lg:hidden"
        >
          {mobileOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span className="max-[389px]:sr-only">{t("Close")}</span>
            </>
          ) : (
            <>
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="max-[389px]:sr-only">Menu</span>
            </>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-canvas px-5 pb-6 pt-3 lg:hidden">
          <nav aria-label={t("Mobile navigation")} className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href} aria-current={active === link.href ? "location" : undefined}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-sm text-muted hover:bg-raised hover:text-ink"
              >
                {t(link.label)}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-line bg-raised text-xs font-medium text-ink"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-line bg-raised text-xs font-medium text-muted"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press col-span-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-ink text-xs font-semibold text-canvas"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                {t("View CV (PDF)")}
              </a>
            </div>
          </nav>
        </div>
      )}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : progressScale }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
      />
    </header>
  );
}
