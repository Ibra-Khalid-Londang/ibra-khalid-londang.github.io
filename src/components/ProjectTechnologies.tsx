import { PROJECTS } from "@/data/portfolio";

export function ProjectTechnologies({ id }: { id: string }) {
  const project = PROJECTS.find((item) => item.id === id);
  if (!project) return null;

  return (
    <section aria-label="Project technologies" className="mt-5 border-t border-[#303239] py-6">
      <h2 className="text-xl font-semibold tracking-tight">Project technologies</h2>
      <dl className="mt-4 space-y-4 text-sm">
        {project.languages.length > 0 && (
          <div>
            <dt className="font-medium text-[#D2B48C]">Languages</dt>
            <dd className="mt-1 text-[#E2E3E6]">{project.languages.join(", ")}</dd>
          </div>
        )}
        <div>
          <dt className="font-medium text-[#D2B48C]">Tools &amp; technologies</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded border border-[#35373D] px-2 py-1 text-xs text-[#D1D3D7]">{tech}</span>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
