import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { Timeline } from "@/components/timeline";
import { Button } from "@/components/button";
import { CredentialBadge } from "@/components/credential-badge";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { skillGroups, certifications, languages } from "@/content/skills";

export const metadata: Metadata = pageMetadata({
  title: "About — Haydar Rizaldy",
  description:
    "Experience, education, skills, and certifications of Haydar Rizaldy across data analytics, data engineering, and automation.",
  path: "/about",
});

export default function AboutPage() {
  const publication = projects.find((project) => project.slug === "course-recommender");

  return (
    <main id="main" className="flex-1">
      <Container className="py-20 sm:py-28">
        <PageHeader
          eyebrow="About"
          title="Experience & Education"
        >
          <p>
            {profile.intro}
          </p>
        </PageHeader>

        {publication?.link && (
          <div className="mt-6">
            <CredentialBadge
              label={profile.publicationBadge}
              href={publication.link.href}
            />
          </div>
        )}

        <section className="mt-16" aria-labelledby="experience-heading">
          <h2
            id="experience-heading"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-muted"
          >
            Experience
          </h2>
          <div className="mt-8">
            <Timeline
              items={experience.map((item) => ({
                period: item.period,
                title: (
                  <h3 className="font-display text-xl leading-snug text-ink">
                    {item.role}
                  </h3>
                ),
                subtitle: item.org,
                summary: item.summary,
                highlights: item.highlights,
                tags: item.tags,
                current: item.period.endsWith("Present"),
              }))}
            />
          </div>
        </section>

        <section data-reveal-target="" suppressHydrationWarning className="mt-20" aria-labelledby="education-heading">
          <h2
            id="education-heading"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-muted"
          >
            Education
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line card-glow p-6">
              <p className="font-display text-xl text-ink">
                {education.telkom.school}
              </p>
              <p className="mt-1 text-sm text-ink/85">{education.telkom.degree}</p>
              {education.telkom.detail && (
                <p className="mt-1 text-sm text-muted">{education.telkom.detail}</p>
              )}
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                {education.telkom.period} · GPA {education.telkom.gpa}
              </p>
            </div>
            <div className="rounded-2xl border border-line card-glow p-6">
              <p className="font-display text-xl text-ink">
                {education.mmu.school}
              </p>
              <p className="mt-1 text-sm text-ink/85">{education.mmu.degree}</p>
              {education.mmu.detail && (
                <p className="mt-1 text-sm text-muted">{education.mmu.detail}</p>
              )}
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                {education.mmu.period} · GPA {education.mmu.gpa}
              </p>
            </div>
          </div>
        </section>

        <section data-reveal-target="" suppressHydrationWarning className="mt-20" aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-muted"
          >
            Skills & Certifications
          </h2>

          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line card-glow">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="grid gap-3 p-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center sm:p-6"
              >
                <dt className="font-display text-lg text-ink">{group.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-background px-3 py-1 text-xs text-ink/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-ink">Certifications</p>
              <ul className="mt-3 max-w-prose space-y-2 text-sm text-muted">
                {certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-ink">Languages</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          className="mt-20 rounded-2xl border border-line card-glow p-8"
          aria-labelledby="cv-heading"
        >
          <h2 id="cv-heading" className="font-display text-2xl text-ink">
            Want the full CV?
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted">
            A one-page PDF with every role, project, and certification.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={profile.cv.href} download={profile.cv.fileName} variant="primary" size="sm">
              Download CV (PDF)
            </Button>
            <Button href={profile.cv.href} variant="outline" size="sm">
              View in browser
            </Button>
            <Button href={profile.linkedin} variant="outline" size="sm">
              View LinkedIn
            </Button>
          </div>
        </section>
      </Container>
    </main>
  );
}
