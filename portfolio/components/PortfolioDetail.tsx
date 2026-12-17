import type { PortfolioSectionName, Project } from "@/types/portfolio";

import { PortfolioDetailContent } from "@/components/PortfolioDetailContent";
import { siteConfig } from "@/config/site";
import { getPortfolioPath } from "@/lib/portfolio-metadata";

type PortfolioDetailProps = {
  project: Project;
  section: PortfolioSectionName;
};

export function PortfolioDetail({ project, section }: PortfolioDetailProps) {
  const isResearch = section === "research";
  const projectUrl = `${siteConfig.url}${getPortfolioPath(section, project.slug)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isResearch ? "ScholarlyArticle" : "CreativeWork",
    name: project.title.en,
    description: project.description.en,
    url: projectUrl,
    image: project.image ? `${siteConfig.url}${project.image}` : undefined,
    keywords: project.tech?.length ? project.tech.join(", ") : undefined,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <PortfolioDetailContent
      project={project}
      section={section}
      siteName={siteConfig.name}
    >
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
    </PortfolioDetailContent>
  );
}
