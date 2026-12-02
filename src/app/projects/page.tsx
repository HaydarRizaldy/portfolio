import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Haydar Rizaldy",
  description:
    "Selected work by Haydar Rizaldy: internal tools, research, and machine-learning projects, each with a case study.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main" className="flex-1">
      <Container className="py-20 sm:py-28">
        <ul className="grid gap-4 sm:grid-cols-2">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              data-reveal-target="" suppressHydrationWarning
              style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              className={index === 0 ? "sm:col-span-2" : ""}
            >
              <ProjectCard project={project} showVisual priority={index === 0} />
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
