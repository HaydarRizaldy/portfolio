import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/button";
import { CopyEmail } from "@/components/copy-email";
import { ProjectCard } from "@/components/project-card";
import { Typewriter } from "@/components/typewriter";
import { ToolLogo } from "@/components/tool-logo";
import { CredentialBadge } from "@/components/credential-badge";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Haydar Rizaldy — Data & Technology Professional",
};

/** Small accent eyebrow + display h2, shared by the home sections. */
function SectionHeading({
  id,
  eyebrow,
  title,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </p>
        <h2
          id={id}
          className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      {action && (
        <Link
          href={action.href}
          className="text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

/**
 * Home. PRD 4 order: introduction → featured projects → experience
 * highlights → contact. All copy comes from the structured content files.
 */
export default function HomePage() {
  // Top three entries = the recruiter's fast summary.
  const highlights = experience.slice(0, 3);
  const publication = projects.find((project) => project.slug === "course-recommender");

  return (
    <main id="main" className="flex-1">
      {/* Terminal greeting band, GitHub-profile style: centred between the
          header and the hero. Line 2 cycles. */}
      <Container className="pt-14 sm:pt-20">
        <p className="text-center font-mono text-base leading-relaxed sm:text-lg">
          <span className="block text-ink">
            <span aria-hidden="true" className="text-muted">
              &gt;{" "}
            </span>
            {profile.greeting}
          </span>
          {/* min-h reserves the line(s) so typing/wrapping never shifts the hero. */}
          <span className="block min-h-[3.25em] text-accent sm:min-h-[1.625em]">
            <span aria-hidden="true" className="text-muted">
              &gt;{" "}
            </span>
            <Typewriter lines={profile.typewriter} />
          </span>
        </p>
      </Container>

      <Container className="pt-12 pb-20 sm:pt-16 sm:pb-24">
        <section>
          <h1 className="max-w-3xl font-display text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {/* Words rise in one by one; the spaces stay real text for copy/paste. */}
            {profile.headline.split(" ").map((word, i) => (
              <span key={i}>
                {i > 0 && " "}
                <span className="rise-in inline-block" style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          {/* Sidebar wrap: the toolkit sits beside the intro while both fit
              (intro ≥ 26rem, toolkit ~20rem) and drops below only when it gets
              too tight, whatever the breakpoint. The headline sits above the
              row, so the toolkit's top lines up with the intro paragraph and it
              stretches to the bottom of the badge; once wrapped, it takes the
              full width at its natural height. */}
          <div className="mt-6 flex flex-wrap items-stretch gap-x-10 gap-y-12 *:min-w-0">
            <div className="grow-[999] basis-[26rem]">
              <p className="max-w-xl text-base text-muted sm:text-lg">
                {profile.intro}
              </p>
              {/* Each item carries its own leading dot; the -ml shifts the first dot
                  of every line outside the box, where overflow-hidden clips it, so
                  separators only ever appear between items on the same line. */}
              <p className="mt-5 max-w-xl overflow-hidden text-sm">
                <span className="-ml-5 flex flex-wrap gap-y-1 *:relative *:pl-5 *:before:absolute *:before:left-2 *:before:text-accent *:before:content-['·']">
                  <span className="text-ink">{profile.letterhead[0]}</span>
                  <span className="text-muted">{profile.letterhead[1]}</span>
                  <span className="text-accent">{profile.availability}</span>
                </span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/projects" variant="primary">
                  View projects
                </Button>
                <Button href={`mailto:${profile.email}`} variant="outline">
                  Get in touch
                </Button>
              </div>
              {publication?.link && (
                <div className="mt-5">
                  <CredentialBadge
                    label={profile.publicationBadge}
                    href={publication.link.href}
                  />
                </div>
              )}
            </div>

            <aside
              aria-label="Toolkit"
              className="flex grow basis-[20rem] flex-col rounded-2xl border border-line card-glow p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Toolkit
              </p>
              {/* Rows spread out to fill the stretched card. */}
              <ul className="mt-5 grid flex-1 grid-cols-4 content-between gap-3">
                {profile.toolkit.map((name, i) => (
                  <ToolLogo key={name} name={name} index={i} />
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </Container>

      <Container className="pb-24">
        <section aria-labelledby="projects-heading">
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured projects"
            title="Selected work"
            action={{ href: "/projects", label: "All projects →" }}
          />
          {/* Curated cards (PRD 5) — same content source as /projects; the first three are featured. */}
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, i) => (
              <li key={project.slug} data-reveal-target="" suppressHydrationWarning style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}>
                <ProjectCard project={project} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Container className="pb-24">
        <section aria-labelledby="experience-heading">
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience highlights"
            title="Where I've worked"
            action={{ href: "/about", label: "See the full timeline →" }}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map((item, i) => (
              <div
                key={`${item.org}-${item.period}`}
                data-reveal-target="" suppressHydrationWarning
                style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
                className="rounded-2xl border border-line card-glow p-6"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl leading-snug text-ink">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm text-accent">{item.org}</p>
                <p className="mt-3 text-sm text-muted">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container className="pb-8">
        <section
          data-reveal-target="" suppressHydrationWarning
          aria-labelledby="contact-heading"
          className="rounded-3xl border border-line card-glow p-8 sm:p-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 max-w-xl font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Let&apos;s talk about data.
          </h2>
          <p className="mt-3 max-w-prose text-sm text-muted sm:text-base">
            Open to data, analytics, and related opportunities — and always up
            for a conversation about what&apos;s possible.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`} variant="primary" size="sm">
              {profile.email}
            </Button>
            <CopyEmail email={profile.email} />
            <Button href={profile.linkedin} variant="outline" size="sm">
              LinkedIn
            </Button>
            <Button href={profile.github} variant="outline" size="sm">
              GitHub
            </Button>
          </div>
        </section>
      </Container>
    </main>
  );
}
