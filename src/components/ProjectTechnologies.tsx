"use client";

import { useLanguage } from "@/components/Preferences";
import { PROJECTS } from "@/data/portfolio";

export function ProjectTechnologies({ id }: { id: string }) {
  const { t } = useLanguage();
  const project = PROJECTS.find((item) => item.id === id);
  if (!project) return null;

  return (
    <section aria-label={t("Project technologies")} className="mt-5 border-t border-rule py-6">
      <h2 className="text-xl font-semibold tracking-tight">{t("Project technologies")}</h2>
      <dl className="mt-4 space-y-4 text-sm">
        {project.languages.length > 0 && (
          <div>
            <dt className="font-medium text-accent">{t("Languages")}</dt>
            <dd className="mt-1 text-ink">{project.languages.join(", ")}</dd>
          </div>
        )}
        <div>
          <dt className="font-medium text-accent">{t("Tools & technologies")}</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded border border-rule px-2 py-1 text-xs text-copy">{t(tech)}</span>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
