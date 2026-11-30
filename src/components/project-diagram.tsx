import type { Project } from "@/content/projects";

/**
 * Visuals for projects that have no approved application screenshot.
 * These are a citation card and a workflow diagram — explicitly labelled as
 * such in their captions, never passed off as real software screens.
 */
export function ProjectDiagram({
  project,
  variant,
}: {
  project: Project;
  variant: "card" | "full";
}) {
  const diagram = project.diagram;
  if (!diagram) return null;

  if (variant === "card") {
    // Spans only: the card wraps this in a <span>, so keep the markup inline.
    return (
      <span
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-center card-glow px-5 py-4"
      >
        {diagram.kind === "citation" ? (
          <>
            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent">
              Publication
            </span>
            <span className="mt-2 block font-display text-lg font-semibold leading-snug text-ink">
              {project.title}
            </span>
            <span className="mt-2 block text-xs text-muted">
              Haydar Rizaldy P. P. et al.
            </span>
            <span className="mt-2 block text-[0.7rem] text-ink/85">
              {diagram.subtitle}
            </span>
            <span className="mt-1 block break-all text-[0.65rem] text-accent">
              {project.link?.label}
            </span>
          </>
        ) : (
          <>
            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent">
              Workflow
            </span>
            <span className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[0.65rem]">
              {diagram.steps?.map((step, i) => (
                <span key={step} className="flex items-center gap-1.5">
                  <span className="rounded-full border border-line bg-surface px-2 py-1 text-ink">
                    {step}
                  </span>
                  {i < (diagram.steps?.length ?? 0) - 1 && (
                    <span aria-hidden="true" className="text-accent">→</span>
                  )}
                </span>
              ))}
            </span>
          </>
        )}
      </span>
    );
  }

  return (
    <figure className="mt-12">
      <div className="overflow-hidden rounded-2xl border border-line card-glow">
        {diagram.kind === "citation" ? (
          <div className="p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Publication
            </p>
            <p className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl">
              {project.title}
            </p>
            <p className="mt-4 max-w-prose text-sm text-muted">{project.authors}</p>
            <p className="mt-5 text-sm text-ink/85">{diagram.subtitle}</p>
            <p className="mt-1 break-all text-sm text-accent">{project.link?.label}</p>
          </div>
        ) : (
          <div className="p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Workflow
            </p>
            <ol className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              {diagram.steps?.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="rounded-full border border-line bg-surface px-4 py-2 text-ink">
                    {step}
                  </span>
                  {i < (diagram.steps?.length ?? 0) - 1 && (
                    <span aria-hidden="true" className="text-lg text-accent">→</span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-xs text-muted">{diagram.caption}</figcaption>
    </figure>
  );
}
