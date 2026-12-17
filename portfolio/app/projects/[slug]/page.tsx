import type { PortfolioPageProps } from "@/types/portfolio";

import { notFound } from "next/navigation";

import { PortfolioDetail } from "@/components/PortfolioDetail";
import { projects } from "@/data/portfolio";
import { getPortfolioMetadata } from "@/lib/portfolio-metadata";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PortfolioPageProps) {
  const { slug } = await params;

  return getPortfolioMetadata(
    projects.find((item) => item.slug === slug),
    "projects",
  );
}

export default async function ProjectPage({ params }: PortfolioPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <PortfolioDetail project={project} section="projects" />;
}
