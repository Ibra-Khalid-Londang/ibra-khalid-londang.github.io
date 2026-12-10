import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const title = "Ethical Hacking Labs · Cybersecurity coursework | Ibra Khalid Londang";
const description = "My fifth-semester ethical hacking coursework, with 19 practical modules and four annotated results from the lab.";
const url = "https://ibrakhalid.dev/projects/ethical-hacking-labs/";
const cover = "/projects/security-labs-cover.webp";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, images: [{ url: "https://ibrakhalid.dev" + cover, width: 1600, height: 1000 }] },
};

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

export default function SecurityLabs() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:underline"><ArrowLeft size={17} aria-hidden="true" /> Back to projects</Link>
      </nav>
      <article>
        <header className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Cybersecurity coursework · Semester 5</p>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">Ethical Hacking Labs</h1>
            <p className="mt-5 text-lg leading-relaxed text-[#D1D3D7]">I completed 19 practical modules this semester. My lab reports document what I observed, from a remote Windows desktop visible inside a virtual machine to a file accessible in cloud storage.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 text-sm font-semibold text-[#D2B48C]">
              <a className="py-3 hover:underline" href="#results">Explore lab results</a>
              <a className="py-3 hover:underline" href="#modules">See all 19 modules</a>
            </div>
          </div>
          <img src={cover} width={1600} height={1000} fetchPriority="high" alt="Lab journal cover with the cloud exercise completion message" className="w-full rounded-xl" />
        </header>
        <section id="results" aria-labelledby="results-heading" className="scroll-mt-5 border-t border-[#303239] py-10">
          <h2 id="results-heading" className="text-3xl font-semibold tracking-tight">Four results from my lab reports</h2>
          {findings.map((f) => (
            <figure key={f.id} className="mt-8 border-b border-[#303239] pb-8">
              <figcaption>
                <p className="font-mono text-xs text-[#D2B48C]">Module {f.module} · {modules[Number(f.module) - 1][0]}</p>
                <h3 className="mt-2 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#C3C5CA]">{f.copy}</p>
              </figcaption>
              <a href={`/security-labs/${f.id}-full.webp`} aria-label={`Open full-size screenshot: ${f.title}`} className="group mt-4 block rounded-lg border border-[#3C3743] bg-[#15121A] p-2 hover:border-[#D2B48C] focus-visible:outline-2 focus-visible:outline-[#D2B48C] sm:p-3">
                <img src={`/security-labs/${f.id}-full.webp`} width={f.width} height={f.height} loading="lazy" className="mx-auto block h-auto max-w-full" alt={f.alt} />
                <span className="mt-2 flex items-center justify-end gap-1 text-xs text-[#D2B48C] group-hover:underline">Open full size <ArrowUpRight size={14} aria-hidden="true" /></span>
              </a>
            </figure>
          ))}
        </section>
        <section id="modules" aria-labelledby="module-heading" className="scroll-mt-5">
          <h2 id="module-heading" className="text-3xl font-semibold tracking-tight">The semester’s 19 modules</h2>
          <p className="mt-3 text-[#C3C5CA]">Topics in report order, with the tools, environments and techniques I used.</p>
          <ol className="mt-6 grid gap-x-10 md:grid-cols-2">
            {modules.map(([topic, tools], index) => (
              <li key={topic} className="flex gap-4 border-t border-[#303239] py-3">
                <span aria-hidden="true" className="mt-1 font-mono text-xs text-[#D2B48C]">{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="font-semibold">{topic}</h3><p className="mt-1 text-sm text-[#C3C5CA]">{tools}</p></div>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </main>
  );
}
