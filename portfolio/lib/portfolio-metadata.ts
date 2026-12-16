import type { Metadata } from "next";
import type { PortfolioSectionName, Project } from "@/types/portfolio";

import { siteConfig } from "@/config/site";

export function getPortfolioPath(section: PortfolioSectionName, slug: string) {
  return `/${section}/${slug}`;
}

export function getPortfolioMetadata(
  project: Project | undefined,
  section: PortfolioSectionName,
): Metadata {
  if (!project) {
    return {};
  }

  const title = project.title;
  const description = project.description;
  const canonical = getPortfolioPath(section, project.slug);
  const image = project.image
    ? [{ url: project.image, alt: project.title }]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}${canonical}`,
      images: image,
      type: "article",
    },
    twitter: {
      card: project.image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? image.map((item) => item.url) : undefined,
    },
  };
}
