"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { CaseNavigation, CaseFooter } from "@/components/CaseNavigation";
import { ArrowDown, Maximize2 } from "lucide-react";

const captures = [
  {
    file: "windows-firewall", width: 882, height: 459, title: "Allowing inbound webmail traffic",
    alt: "PowerShell lists the enabled inbound allow rule named Buka Port 80 WebMail.",
    caption: "After restarting IIS, I added a Windows Firewall rule for webmail on port 80. The PowerShell output shows the rule enabled, with its direction set to Inbound and its action set to Allow.",
  },
  {
    file: "webmail-client", width: 908, height: 841, title: "Reaching webmail from the client",
    alt: "The MailEnable sign-in page is open at a private network address in the Windows client VM.",
    caption: "From the Windows client, I opened MailEnable at its private lab address. Reaching the sign-in page gave me a concrete check that the web interface was accessible from another machine.",
  },
  {
    file: "laravel-setup", width: 1920, height: 1200, title: "Setting up Laravel on Windows",
    alt: "The Windows terminal shows Composer selecting a compatible Laravel template and switching to a source checkout.",
    caption: "My local PHP version was too old for the latest Laravel template. Composer selected a compatible 12.x template, then fetched it from source because ZIP support was missing. This capture comes from the Windows development environment.",
  },
  {
    file: "digisix-client", width: 1016, height: 882, title: "Opening the DigiSix site by hostname",
    alt: "The DigiSix Agency page loads by hostname in a VirtualBox Windows client with a Not secure warning.",
    caption: "The client loaded the DigiSix page by its lab hostname over HTTPS. The browser displayed “Not secure”, so certificate trust remained unverified in this check.",
  },
];

const action = "inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-accent hover:underline";
const sectionTitle = "text-3xl font-semibold tracking-tight";

const gallery = captures.map(item => ({ src: "/sysadmin/" + item.file + ".webp", caption: item.caption }));

export default function MultiServerCaseStudy({ cover }: { cover: string }) {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:px-10">
      <CaseNavigation id="multi-server-infra" />
      <article>
        <header className="grid items-center gap-7 py-9 sm:py-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div>
            <h1 className="mt-3 text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl">{t("Multi-server administration lab")}</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-copy">
              {t("I built a Windows domain, configured file and network services, and hosted a Laravel application on Ubuntu. A separate Windows client let me test what a user could actually reach from the lab network.")}
            </p>
            <a href="#lab-captures" className={`mt-4 ${action}`}>
              {t("View lab screenshots")} <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <ImageLink href={cover} aria-label={t("Open the multi-server lab cover at full size")} className="block rounded-xl">
            <img src={cover} width={1600} height={1000} fetchPriority="high"
              alt={t("Multi-server lab cover with the original PowerShell and Windows browser captures")}
              className="h-auto w-full rounded-xl border border-rule" />
          </ImageLink>
        </header>

        <section aria-labelledby="my-work" className="grid items-start gap-4 border-t border-rule py-9 sm:py-12 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
          <h2 id="my-work" className={sectionTitle}>{t("My work and the DigiSix presentation")}</h2>
          <div className="max-w-prose space-y-3 leading-relaxed text-copy">
            <p>
              {t("I completed the Windows Server, Windows client and Ubuntu Server exercises individually. For the presentation to our lecturer, we worked as DigiSix and divided the modules among presenters.")}
            </p>
            <p>
              {t("I used VMware Workstation during the coursework. The two browser captures below show a Windows client running in Oracle VM VirtualBox.")}
            </p>
          </div>
        </section>

        <section id="lab-captures" aria-labelledby="captures-title" className="scroll-mt-6 border-t border-rule py-10 sm:py-12">
          <h2 id="captures-title" className={sectionTitle}>{t("Selected lab screenshots")}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-copy">
            {t("These four captures document setup steps and checks from the client. Open any image to read the original output at full size.")}
          </p>
          <div className="mt-6 grid gap-x-7 gap-y-9 md:grid-cols-2">
            {captures.map((capture) => (
              <figure key={capture.file} className="min-w-0">
                <ImageLink slides={gallery} href={`/sysadmin/${capture.file}.webp`} aria-label={t("Open full size") + " · " + t(capture.title)}
                  className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-rule bg-[#101820] hover:border-ocean">
                  <img src={`/sysadmin/${capture.file}.webp`} alt={t(capture.alt)} width={capture.width} height={capture.height}
                    loading="lazy" className="h-full w-full object-contain" />
                  <span aria-hidden="true" className="absolute right-2 top-2 rounded-md border border-white/30 bg-[#101820] p-2 text-white group-hover:bg-[#263D50]">
                    <Maximize2 size={14} />
                  </span>
                </ImageLink>
                <figcaption className="mt-3">
                  <h3 className="text-lg font-semibold tracking-tight">{t(capture.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{t(capture.caption)}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="services" className="border-t border-rule py-10 sm:py-12">
          <h2 id="services" className={sectionTitle}>{t("Services I configured across the semester")}</h2>
          <div className="mt-6 grid gap-7 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="text-xl font-semibold">Windows Server</h3>
              <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-copy marker:text-ocean">
                <li>{t("Set up Active Directory Domain Services on a domain controller, managed users and groups, joined a Windows client to the domain, and configured AD FS for federation.")}</li>
                <li>{t("Configured DNS, DHCP and NTP for name resolution, address assignment and time synchronization. Set up RRAS for VPN access and used RDP for remote administration.")}</li>
                <li>{t("Managed file services with DFS and FSRM. Configured IIS for HTTP and HTTPS sites and FTP transfers.")}</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Ubuntu Server</h3>
              <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-copy marker:text-ocean">
                <li>{t("Configured Apache and Nginx in web server exercises, hosted a Laravel application with SQLite, and set up HTTPS with TLS.")}</li>
                <li>{t("Set up OpenSSH for remote administration, FTP for file transfers and NTP for time synchronization.")}</li>
                <li>{t("Managed network settings and firewall rules for the lab services.")}</li>
              </ul>
            </div>
          </div>
        </section>
        <ProjectTechnologies id="multi-server-infra" />
      </article>
      <CaseFooter id="multi-server-infra" />
    </main>
  );
}
