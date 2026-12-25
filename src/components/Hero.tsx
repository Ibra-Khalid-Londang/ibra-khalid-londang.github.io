"use client";

import { useReducedMotion } from "./useReducedMotion";
import { useLanguage } from "@/components/Preferences";
import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import dynamic from "next/dynamic";
import { InteractiveDisplayTitle } from "./InteractiveDisplayTitle";

const Hero3D = dynamic(() => import("./Hero3D").then(mod => mod.Hero3D), { ssr: false });

const MARQUEE_ITEMS = [
  "WEB DEVELOPMENT",
  "AI & MACHINE LEARNING",
  "COMPUTER VISION",
  "MOBILE APPS",
  "FULL-STACK ENGINEERING",
  "PRODUCT UI/UX",
];

export function Hero() {
  const { t } = useLanguage();
  const heroSectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress: desktopHeroProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const smoothDesktopProgress = useSpring(desktopHeroProgress, {
    stiffness: 150,
    damping: 26,
  });

  const desktopY = useTransform(smoothDesktopProgress, [0, 1], [0, 60]);
  const desktopOpacity = useTransform(smoothDesktopProgress, [0, 0.85], [1, 0.38]);

  return (
    <section
      ref={heroSectionRef}
      className="portfolio-hero relative overflow-x-clip border-b border-line bg-canvas"
    >
      <div className="hero-content relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-3 px-5 pt-16 pb-8 sm:px-6 md:grid-cols-[3fr_2fr] sm:pt-20 md:gap-12 md:py-24 lg:py-28">
        {/* Text & CTA column: below portrait on mobile, left column on desktop */}
        <div className="order-2 md:order-1">
          <div className="relative z-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-accent">
              {t(PROFILE.role)}
            </p>
            <InteractiveDisplayTitle />
          </div>

          <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-muted sm:text-lg md:mt-5">
            {t(PROFILE.headline)}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 md:mt-4 md:gap-3.5">
            <a
              href="#projects"
              className="btn-press inline-flex min-h-11 items-center rounded-lg bg-ink px-3.5 text-sm font-semibold sm:px-5 text-canvas hover:bg-accent"
            >
              {t("View projects")}
            </a>
            <a
              href={PROFILE.cvPath}
              download
              className="btn-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink sm:px-4 hover:border-accent/60 hover:text-accent"
            >
              <Download size={16} aria-hidden="true" />
              {t("Download CV")}
            </a>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 text-xs text-copy sm:text-sm">
            <a href="#contact" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {t(PROFILE.status)}
            </a>
            <span>{PROFILE.location}</span>
          </div>
          <div className="mt-2 flex flex-col items-start border-t border-line pt-2 text-sm text-accent">
            <a href="/projects/paradoks-mesuji/" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              {t("Top 7 · AI & Coding Dashboard Challenge")} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="/projects/farmasight/" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              {t("Top 10 · Play IT! PLUS Health Track")} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3D Portrait Stage: full-width hero centerpiece on mobile, right column on desktop */}
        <div
          id="hero-portrait"
          className="relative order-1 flex min-h-[255px] w-full items-center justify-center sm:min-h-[340px] md:order-2 md:min-h-[460px]"
        >
          {!shouldReduceMotion && <Hero3D />}

          {/* Warm obsidian studio rim backdrop behind the cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(210,180,140,0.16),transparent_64%)] md:bg-[radial-gradient(circle_at_50%_46%,rgba(210,180,140,0.12),transparent_62%)]"
          />

          <motion.div
            style={isDesktop && !shouldReduceMotion ? { y: desktopY, opacity: desktopOpacity } : undefined}
            className="relative z-10 w-full max-w-[clamp(158px,23dvh,205px)] sm:max-w-[240px] md:max-w-[365px]"
          >
            <img
              src={PROFILE.portraitPath}
              srcSet={`/ibra-portrait-small.webp 384w, ${PROFILE.portraitPath} 687w`}
              sizes="(min-width: 768px) 365px, (min-width: 640px) 240px, 205px"
              alt="Ibra Khalid Londang"
              width={687}
              height={1106}
              fetchPriority="high"
              className="portrait-mask block h-auto w-full object-contain select-none"
            />
          </motion.div>
        </div>
      </div>

      {/* Editorial kinetic marquee ribbon */}
      <div
        aria-hidden="true"
        className="relative z-20 overflow-hidden border-t border-line bg-accent py-2.5 text-canvas"
      >
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center font-mono text-xs font-bold tracking-[0.14em]"
                >
                  <span className="px-5">{t(item)}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-canvas/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
