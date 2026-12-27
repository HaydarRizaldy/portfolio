import { profile } from "@/content/profile";
import type { Project } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Haydar Rizaldy",
      description:
        "Portfolio of Haydar Rizaldy across data analytics, data engineering, automation, and applied technology.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      url: siteUrl,
      jobTitle: profile.positioning,
      sameAs: [profile.linkedin, profile.github],
    },
  ],
};

/** Author names from "A, B, C — Affiliation". Falls back to the owner alone. */
function paperAuthors(project: Project): string[] {
  const names = project.authors?.split(" — ")[0].split(",").map((n) => n.trim()).filter(Boolean);
  return names?.length ? names : [profile.name];
}

export function projectStructuredData(project: Project) {
  const url = `${siteUrl}/projects/${project.slug}`;
  const isPaper = project.slug === "course-recommender";

  const mainEntity = isPaper
    ? {
        "@type": "ScholarlyArticle",
        "@id": `${url}/#work`,
        headline: project.title,
        name: project.title,
        description: project.summary,
        url,
        // Every author from the citation (projects.ts `authors`), the owner first.
        author: paperAuthors(project).map((name, i) =>
          i === 0
            ? { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name }
            : { "@type": "Person", name },
        ),
        sameAs: project.link?.href,
        keywords: [...project.tags, ...project.tech],
        ...(project.datePublished ? { datePublished: project.datePublished } : {}),
      }
    : {
        "@type": "CreativeWork",
        "@id": `${url}/#work`,
        name: project.title,
        description: project.summary,
        url,
        creator: {
          "@id": `${siteUrl}/#person`,
        },
        keywords: [...project.tags, ...project.tech],
        ...(project.repositoryUrl
          ? { codeRepository: project.repositoryUrl }
          : project.link?.href.startsWith("https://github.com/")
            ? { codeRepository: project.link.href }
            : {}),
      };

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name: `${project.title} — Haydar Rizaldy`,
    description: project.summary,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#person` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${siteUrl}/projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: url,
        },
      ],
    },
    mainEntity,
    inLanguage: "en",
  };
}
