"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Hero3D } from "./Hero3D";
import { InteractiveDisplayTitle } from "./InteractiveDisplayTitle";

const MARQUEE_ITEMS = [
  "WEB DEVELOPMENT",
  "AI & MACHINE LEARNING",
  "COMPUTER VISION",
  "MOBILE APPS",
  "FULL-STACK ENGINEERING",
  "PRODUCT UI/UX",
];

export function Hero() {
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
      className="portfolio-hero relative overflow-x-clip border-b border-[#1C1E24] bg-[#050506]"
    >
      <div className="hero-content relative z-10 mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-center px-5 pt-24 pb-9 sm:px-6 md:grid-cols-[3fr_2fr] md:gap-12 md:py-24 lg:py-28">
        <div className="contents md:block">
          <div className="relative z-10 col-start-1 row-start-1">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D2B48C]">
              {PROFILE.role}
            </p>
            <InteractiveDisplayTitle />
          </div>
          <div className="col-span-full row-start-2">
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#B4B7BE] sm:text-lg md:mt-5">
              {PROFILE.headline}
            </p>

            <a
              href="#farmasight"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#D2B48C] hover:underline underline-offset-4"
            >
              FarmaSight &middot; Health track Top 10
              <ArrowDownRight size={15} aria-hidden="true" />
            </a>

            <div className="mt-4 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-press inline-flex min-h-11 items-center rounded-lg bg-[#F7F6F2] px-5 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]"
              >
                View projects
              </a>
              <a
                href={PROFILE.cvPath}
                download
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#1C1E24] bg-[#0B0C0F] px-4 text-sm font-medium text-[#F7F6F2] hover:border-[#D2B48C]/60 hover:text-[#D2B48C]"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#A4A7AE]">
              {PROFILE.location} &middot; {PROFILE.status}
            </p>
          </div>
        </div>

        <div
          id="hero-portrait"
          className="relative col-start-2 row-start-1 flex items-center justify-center md:min-h-[460px]"
        >
          <Hero3D />

          {/* Subtle warm obsidian studio rim backdrop behind the cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(210,180,140,0.12),transparent_62%)]"
          />

          <motion.div
            style={isDesktop && !shouldReduceMotion ? { y: desktopY, opacity: desktopOpacity } : undefined}
            className="relative z-10 w-full max-w-[155px] md:max-w-[365px]"
          >
            <img
              src={PROFILE.portraitPath}
              srcSet={`/ibra-portrait-small.webp 384w, ${PROFILE.portraitPath} 687w`}
              sizes="(min-width: 768px) 365px, 155px"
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
        className="relative z-20 overflow-hidden border-t border-[#1C1E24] bg-[#D2B48C] py-2.5 text-[#050506]"
      >
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center font-mono text-xs font-bold tracking-[0.14em]"
                >
                  <span className="px-5">{item}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#050506]/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
