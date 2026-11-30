import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";

/** Compact listing row: a quiet alternative to a wall of equal cards. */
export function ProjectRow({ project }: { project: Project }) {
  const visual = project.visuals?.[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid gap-3 py-6 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
    >
      <span
        aria-hidden="true"
        className="hidden h-20 w-28 overflow-hidden rounded-md border border-line sm:block"
      >
        {visual ? (
          <Image
            src={visual.src}
            alt=""
            width={visual.width}
            height={visual.height}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            sizes="7rem"
          />
        ) : (
          <span className="grid h-full place-items-center text-xs text-accent">
            {project.diagram?.kind === "citation" ? "Paper" : "Internship"}
          </span>
        )}
      </span>
      <span>
        <span className="block text-xs text-muted">{project.cardLabel}</span>
        <span className="mt-1 block font-display text-xl leading-snug text-ink transition-colors group-hover:text-accent">
          {project.title}
        </span>
        <span className="mt-1 block text-sm text-muted">{project.summary}</span>
      </span>
      <span
        aria-hidden="true"
        className="hidden text-accent transition-transform duration-150 group-hover:translate-x-1 sm:block"
      >
        →
      </span>
    </Link>
  );
}
