"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Hero3D } from "./Hero3D";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#23262D] pb-14 md:py-24 lg:py-32">
      <Hero3D />
      <div className="relative mx-auto grid max-w-6xl items-center px-5 sm:px-6 md:grid-cols-[3fr_2fr] md:gap-12">
        {/* On mobile (< md), text fills the full first viewport (100dvh) so the portrait only appears after scrolling */}
        <div className="flex min-h-[100dvh] flex-col justify-center pt-16 pb-10 md:block md:min-h-0 md:py-0">
          <p className="text-sm font-medium text-[#D2B48C]">{PROFILE.role}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>
          <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-[#B4B7BE] sm:text-lg">
            {PROFILE.headline}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href="#projects"
              className="btn-press inline-flex min-h-11 items-center rounded-lg bg-[#F4F3EF] px-5 text-sm font-semibold text-[#0C0D0F] hover:bg-[#D2B48C]"
            >
              View projects
            </a>
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-[#D2B48C]"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-[#A4A7AE]">
            {PROFILE.location} &middot; {PROFILE.status}
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="flex justify-center pt-6 md:pt-0"
        >
          <img
            src={PROFILE.portraitPath}
            alt="Ibra Khalid Londang"
            width={451}
            height={712}
            fetchPriority="high"
            className="portrait-mask w-full max-w-[280px] object-contain sm:max-w-[320px] md:max-w-[360px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
