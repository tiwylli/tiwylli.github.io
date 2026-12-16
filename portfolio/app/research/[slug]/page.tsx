import type { PortfolioPageProps } from "@/types/portfolio";

import { notFound } from "next/navigation";

import { PortfolioDetail } from "@/components/PortfolioDetail";
import { research } from "@/data/portfolio";
import { getPortfolioMetadata } from "@/lib/portfolio-metadata";

export function generateStaticParams() {
  return research.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PortfolioPageProps) {
  const { slug } = await params;

  return getPortfolioMetadata(
    research.find((item) => item.slug === slug),
    "research",
  );
}

export default async function ResearchPage({ params }: PortfolioPageProps) {
  const { slug } = await params;
  const project = research.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <PortfolioDetail project={project} section="research" />;
}
