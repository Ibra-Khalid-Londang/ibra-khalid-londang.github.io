"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const STACK_TABS = [
  {
    id: "web",
    label: "Web",
    summary: "Full-stack web apps with SSR, auth, and relational backends.",
    items: ["Next.js", "React", "TypeScript", "Laravel", "PHP", "Tailwind CSS", "Supabase"],
  },
  {
    id: "mobile",
    label: "Mobile",
    summary: "Cross-platform mobile apps with state and auth workflows.",
    items: ["Flutter", "Dart", "Supabase Auth", "SQLite"],
  },
  {
    id: "vision",
    label: "AI / Vision",
    summary: "Real-time hand landmark tracking and gesture classification.",
    items: ["Python", "MediaPipe", "SVM", "Computer Vision", "Machine Learning"],
  },
  {
    id: "infra",
    label: "Infra & Design",
    summary: "UI prototyping, UML modeling, and Linux/Windows server hosting.",
    items: ["Figma", "UML", "Ubuntu Server", "Windows Server", "VMware", "Nginx", "Git"],
  },
] as const;

const MILESTONES = [
  {
    title: "Chelution Software House",
    detail: "Team member building digital products for local MSMEs",
    year: "2026 - Present",
  },
  {
    title: "Komunitas Mahasiswa IT (KOMIT)",
    detail: "Head of Education leading study classes and mentoring",
    year: "2026 - Present",
  },
  {
    title: "State Polytechnic of Lhokseumawe",
    detail: "B.App.Sc Informatics Engineering (5th Semester)",
    year: "2024 - Present",
  },
];

export function AboutHighlights() {
  const [activeTab, setActiveTab] = useState<(typeof STACK_TABS)[number]["id"]>("web");
  const current = STACK_TABS.find((t) => t.id === activeTab) ?? STACK_TABS[0];

  return (
    <section
      id="about"
      className="border-t border-[#1C1E24] bg-[#090A0D] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Stack Explorer */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#D2B48C]">About & Stack</p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F7F6F2] sm:text-3xl">
              Tools I build with
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B4B7BE]">
              From browser photobooths and Flutter chat apps to webcam sign
              language recognition and virtualized web hosting.
            </p>

            <div
              role="group"
              aria-label="Select technology focus"
              className="mt-6 flex flex-wrap gap-2"
            >
              {STACK_TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`btn-press min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium sm:min-h-[36px] ${
                      active
                        ? "bg-[#F7F6F2] text-[#050506]"
                        : "border border-[#1C1E24] bg-[#0B0C0F] text-[#B4B7BE] hover:border-[#323640] hover:text-[#F7F6F2]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-[#1C1E24] bg-[#0B0C0F] p-5">
              <p className="text-xs text-[#B4B7BE]">{current.summary}</p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {current.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#1C1E24] bg-[#050506] px-2.5 py-1 font-mono text-xs text-[#F7F6F2]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <a
                href={PROFILE.cvPath}
                download
                className="btn-press inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#D2B48C] hover:text-[#F4F3EF]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download full CV (PDF) for complete coursework & history
              </a>
            </div>
          </div>

          {/* Right: Compact Milestones */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#8C919B]">
              Experience & education
            </p>
            <div className="mt-3 divide-y divide-[#1C1E24] border-y border-[#1C1E24]">
              {MILESTONES.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[#F7F6F2]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#B4B7BE]">{item.detail}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#8C919B]">
                    {item.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
