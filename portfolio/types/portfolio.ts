import type { OrganizationImageId } from "@/data/organizations";
import type { LocalizedText } from "@/lib/messages";

export type NavItem = {
  label: LocalizedText;
  href: string; // anchor target like #about
};

export type HeroContent = {
  name: string;
  intro: LocalizedText;
  resumeUrl?: LocalizedText;
};

export type SocialLink = {
  label: LocalizedText;
  href: string;
  icon: "mail" | "linkedin" | "github";
};

export type PortfolioSectionName = "projects" | "research";

export type PortfolioPageProps = {
  params: Promise<{ slug: string }>;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  tech: string[];
  date?: LocalizedText;
  github?: string;
  video?: string;
  image?: string;
  details?: LocalizedText[];
  demo?: string;
  repo?: string;
};

export type Role = {
  company: string | LocalizedText;
  organizationImage?: OrganizationImageId;
  title: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  bullets?: LocalizedText[];
};

export type EducationItem = {
  school: string | LocalizedText;
  organizationImage?: OrganizationImageId;
  degree: LocalizedText;
  period: LocalizedText;
  summary?: LocalizedText;
};
