"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Hero3D } from "./Hero3D";
import { InteractiveDisplayTitle } from "./InteractiveDisplayTitle";

const MARQUEE_ITEMS = [
  "WEB DEVELOPMENT",
  "COMPUTER VISION",
  "MOBILE APPS",
  "FULL-STACK ENGINEERING",
  "UI PROTOTYPING",
  "3D WEB INTERFACES",
];

export function Hero() {
  const portraitStageRef = useRef<HTMLDivElement>(null);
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

  // Continuous scroll-linked choreography for mobile portrait entrance & parallax
  const { scrollYProgress: mobileStageProgress } = useScroll({
    target: portraitStageRef,
    offset: ["start end", "end start"],
  });
  const smoothMobileProgress = useSpring(mobileStageProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  // Desktop subtle scroll-sink parallax
  const { scrollYProgress: desktopHeroProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const smoothDesktopProgress = useSpring(desktopHeroProgress, {
    stiffness: 150,
    damping: 26,
  });

  const mobileY = useTransform(smoothMobileProgress, [0, 0.42, 0.72, 1], [100, 0, 0, 40]);
  const mobileOpacity = useTransform(smoothMobileProgress, [0, 0.32, 0.85, 1], [0.05, 1, 1, 0.6]);
  const mobileScale = useTransform(smoothMobileProgress, [0, 0.42, 0.85], [0.85, 1, 0.98]);
  const mobileRotateX = useTransform(smoothMobileProgress, [0, 0.42], [14, 0]);

  const desktopY = useTransform(smoothDesktopProgress, [0, 1], [0, 60]);
  const desktopOpacity = useTransform(smoothDesktopProgress, [0, 0.85], [1, 0.38]);

  return (
    <section
      ref={heroSectionRef}
      className="relative overflow-x-clip border-b border-[#1C1E24] bg-[#050506]"
    >
      <div className="relative z-10 mx-auto grid max-w-6xl items-center px-5 sm:px-6 md:grid-cols-[3fr_2fr] md:gap-12 md:py-24 lg:py-28">
        {/* Clean text stage (zero distracting 3D behind headline) */}
        <div className="relative flex min-h-[100dvh] flex-col justify-center pt-16 pb-14 md:block md:min-h-0 md:py-0">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D2B48C]">
            {PROFILE.role}
          </p>

          <InteractiveDisplayTitle />

          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#B4B7BE] sm:text-lg">
            {PROFILE.headline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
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

          <p className="mt-6 text-xs leading-relaxed text-[#8C919B]">
            {PROFILE.location} &middot; {PROFILE.status}
          </p>

          {/* Subtle mobile scroll cue */}
          <div className="absolute inset-x-0 bottom-5 flex justify-center md:hidden">
            <a
              href="#hero-portrait"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#8C919B] hover:text-[#D2B48C]"
            >
              <span>Scroll</span>
              <motion.span
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={13} />
              </motion.span>
            </a>
          </div>
        </div>

        {/* Dedicated 3D portrait stage: 3D gyroscope lives strictly behind the portrait */}
        <div
          id="hero-portrait"
          ref={portraitStageRef}
          style={{ perspective: 1000 }}
          className="relative flex min-h-[78dvh] items-center justify-center py-10 md:min-h-[460px] md:py-0"
        >
          <Hero3D />

          {/* Subtle warm obsidian studio rim backdrop behind the cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(210,180,140,0.12),transparent_62%)]"
          />

          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : isDesktop
                  ? { y: desktopY, opacity: desktopOpacity }
                  : {
                      y: mobileY,
                      opacity: mobileOpacity,
                      scale: mobileScale,
                      rotateX: mobileRotateX,
                      transformOrigin: "center bottom",
                    }
            }
            className="relative z-10 w-full max-w-[295px] will-change-transform sm:max-w-[335px] md:max-w-[385px]"
          >
            <img
              src={PROFILE.portraitPath}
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
