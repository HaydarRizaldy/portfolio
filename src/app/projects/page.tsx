import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Haydar Rizaldy",
  description:
    "Selected work by Haydar Rizaldy: internal and personal tools, research, and machine-learning projects, each with a case study.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main" className="flex-1">
      <Container className="py-20 sm:py-28">
        <PageHeader eyebrow="Projects" title="Projects & Case Studies">
          <p>
            Internal and personal tools, research, and machine-learning work — each with a case study
            covering the challenge, the solution, and my contribution.
          </p>
        </PageHeader>

        {/* Equal cards: no featured span, and auto-rows-fr gives every row the
            height of the tallest card. */}
        <ul className="mt-14 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              data-reveal-target="" suppressHydrationWarning
              style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
            >
              <ProjectCard project={project} showVisual priority={index === 0} />
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
