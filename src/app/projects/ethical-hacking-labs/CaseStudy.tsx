"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { CaseNavigation, CaseFooter } from "@/components/CaseNavigation";
import { ArrowUpRight } from "lucide-react";

const modules = [
  ["Footprinting", "WHOIS lookup"],
  ["Scanning", "Zenmap"],
  ["Enumeration", "DNSRecon"],
  ["Vulnerability Analysis", "Nikto"],
  ["System Hacking", "Metasploit · Windows executable"],
  ["Sniffing", "Bettercap"],
  ["Malware Threats", "Metasploit · Trojan executable"],
  ["Denial of Service", "ApacheBench (ab)"],
  ["Social Engineering", "Social-Engineer Toolkit (SET)"],
  ["Session Hijacking", "PHP session cookie (PHPSESSID) · Docker · DVWA"],
  ["Evading IDS, Firewalls and Honeypots", "PentBox"],
  ["Hacking Web Servers", "Uniscan · Docker"],
  ["Hacking Web Applications", "Docker containers · sqlmap"],
  ["SQL Injection", "sqlmap"],
  ["Hacking Wireless Networks", "Password auditing · brute-force guessing"],
  ["Hacking Mobile Platforms", "Seeker · Geolocation API"],
  ["Hacking IoT", "SayCheese · ngrok"],
  ["Cloud Computing", "AWS CLI · flaws.cloud"],
  ["Cryptography", "Hashcat · John the Ripper · SHA-256 · OpenSSL · dictionary attacks"],
];

const findings = [
  { id: "malware", module: "07", title: "A desktop visible through a remote session", width: 1920, height: 1200,
    alt: "A VMware lab window showing the remote Windows desktop in a screen-sharing viewer",
    copy: "Inside the lab VM, the viewer displayed the Windows desktop while its status read Playing. I could see what was open in the remote browser from the other machine." },
  { id: "sql", module: "14", title: "A parameter flagged for review", width: 1614, height: 939,
    alt: "Scanner output containing a timing-based finding for a query parameter",
    copy: "The scanner flagged a query parameter after observing a timing difference. In a code review, I would trace that parameter into the database query and check how its value is bound." },
  { id: "iot", module: "17", title: "Camera access leaves a visible record", width: 1390, height: 783,
    alt: "Lab terminal showing repeated camera-file receipt messages",
    copy: "The lab console logged each camera file as it arrived. Seeing the repeated entries made me pay closer attention to which sites have camera permission in my browser." },
  { id: "cloud", module: "18", title: "Cloud storage permissions in practice", width: 952, height: 1000,
    alt: "The flaws.cloud exercise displays its secret-file completion message",
    copy: "The challenge displayed its completion message when I reached the exercise file. It illustrated the difference between an object being hard to find and its storage permissions actually restricting access." },
];

const gallery = findings.map(item => ({ src: "/security-labs/" + item.id + "-full.webp", caption: item.alt }));

export default function SecurityLabs({ cover }: { cover: string }) {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 lg:px-10">
      <CaseNavigation id="ethical-hacking-labs" />
      <article>
        <header className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">Ethical Hacking Labs</h1>
            <p className="mt-5 text-lg leading-relaxed text-copy">{t("I completed 19 practical modules this semester. My lab reports document what I observed, from a remote Windows desktop visible inside a virtual machine to a file accessible in cloud storage.")}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 text-sm font-semibold text-accent">
              <a className="py-3 hover:underline" href="#results">{t("Explore lab results")}</a>
              <a className="py-3 hover:underline" href="#modules">{t("See all 19 modules")}</a>
            </div>
          </div>
          <img src={cover} width={1600} height={1000} fetchPriority="high" alt={t("Lab journal cover with the cloud exercise completion message")} className="w-full rounded-xl" />
        </header>
        <section id="results" aria-labelledby="results-heading" className="scroll-mt-5 border-t border-rule py-10">
          <h2 id="results-heading" className="text-3xl font-semibold tracking-tight">{t("Four results from my lab reports")}</h2>
          {findings.map((f) => (
            <figure key={f.id} className="mt-8 border-b border-rule pb-8">
              <figcaption>
                <p className="font-mono text-xs text-accent">{t("Module")} {f.module} · {t(modules[Number(f.module) - 1][0])}</p>
                <h3 className="mt-2 text-xl font-semibold">{t(f.title)}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-copy">{t(f.copy)}</p>
              </figcaption>
              <ImageLink slides={gallery} href={`/security-labs/${f.id}-full.webp`} aria-label={t("Open full size") + " · " + t(f.title)} className="group mt-4 block rounded-lg border border-rule bg-raised p-2 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent sm:p-3">
                <img src={`/security-labs/${f.id}-full.webp`} width={f.width} height={f.height} loading="lazy" className="mx-auto block h-auto max-w-full" alt={t(f.alt)} />
                <span className="mt-2 flex items-center justify-end gap-1 text-xs text-accent group-hover:underline">{t("Open full size")} <ArrowUpRight size={14} aria-hidden="true" /></span>
              </ImageLink>
            </figure>
          ))}
        </section>
        <section id="modules" aria-labelledby="module-heading" className="scroll-mt-5">
          <h2 id="module-heading" className="text-3xl font-semibold tracking-tight">{t("The semester’s 19 modules")}</h2>
          <p className="mt-3 text-copy">{t("Topics in report order, with the tools, environments and techniques I used.")}</p>
          <ol className="mt-6 grid gap-x-10 md:grid-cols-2">
            {modules.map(([topic, tools], index) => (
              <li key={topic} className="flex gap-4 border-t border-rule py-3">
                <span aria-hidden="true" className="mt-1 font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="font-semibold">{t(topic)}</h3><p className="mt-1 text-sm text-copy">{t(tools)}</p></div>
              </li>
            ))}
          </ol>
        </section>
      </article>
      <CaseFooter id="ethical-hacking-labs" />
    </main>
  );
}
