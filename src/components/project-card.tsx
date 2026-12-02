import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProjectDiagram } from "@/components/project-diagram";

/**
 * Project card shared by Home (featured) and /projects (listing).
 * `showVisual` renders a 16:9 crop (top of the image) of the first approved visual;
 * the full image lives on the case study. `headingLevel` keeps the outline
 * correct: h2 on /projects (directly under the page h1), h3 under a section h2.
 */
export function ProjectCard({
  project,
  showVisual = false,
  priority = false,
  headingLevel = "h2",
  className = "",
}: {
  project: Project;
  showVisual?: boolean;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Heading = headingLevel;
  const visual = project.visuals?.[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex h-full flex-col rounded-2xl border border-line card-spotlight p-6 hover:border-ink/30 ${className}`}
    >
      {showVisual && (project.diagram || visual) && (
        <span className="mb-6 block aspect-video overflow-hidden rounded-xl border border-line">
          {project.diagram ? (
            <ProjectDiagram project={project} variant="card" />
          ) : visual ? (
            <Image
              src={visual.src}
              alt={visual.alt}
              width={visual.width}
              height={visual.height}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
              priority={priority}
            />
          ) : null}
        </span>
      )}
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        {project.cardLabel}
      </p>
      <Heading className="mt-2 font-display text-2xl leading-snug text-ink">
        {project.title}
      </Heading>
      <p className="mt-2 max-w-prose text-sm text-muted">{project.summary}</p>
      <p className="mt-4 text-xs text-muted">
        <span className="text-ink/80">{project.statusLabel}</span>
        <span aria-hidden="true" className="px-1.5 text-accent">·</span>
        {project.accessLabel}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-line px-3 py-1 text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
        Read the case study{" "}
        <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
