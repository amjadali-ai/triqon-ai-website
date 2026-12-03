import rawContent from "@/content/siteContent.json";

export interface CompanySocials {
  linkedin: string;
  facebook: string;
  instagram: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  email: string;
  websiteUrl: string;
  socials: CompanySocials;
  footerSummary: string;
}

export interface HeroHighlight {
  label: string;
  value: string;
}

export interface HeroContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineAccent: string;
  lead: string;
  sublead: string;
  primaryCta: string;
  secondaryCta: string;
  cardHeader: string;
  highlights: HeroHighlight[];
}

export interface AudienceItem {
  title: string;
  detail: string;
}

export interface AboutContent {
  eyebrow: string;
  heading: string;
  description: string;
  audienceTag: string;
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionText: string;
  approachTitle: string;
  approachText: string;
  audiences: AudienceItem[];
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  topicLabel: string;
  priority?: boolean;
  summary: string;
  benefits?: string[];
  capabilities: string[];
  accent: "forest" | "sage" | "terracotta";
}

export interface ProfessionalProject {
  id: string;
  title: string;
  organization: string;
  attribution: string;
  category: "Professional Experience";
  statusLabel?: string;
  previewType?: "voice-ai" | "saas-portal" | "rag-engine";
  description: string;
  problem?: string;
  solution?: string;
  businessValue?: string;
  resultsNote?: string;
  stack: string[];
  highlights: string[];
}

export interface GitHubRepository {
  name: string;
  owner: string;
  statusLabel?: string;
  previewType?: "ai-mentor" | "web-platform";
  url: string;
  description: string;
  problem?: string;
  solution?: string;
  businessValue?: string;
  language: string;
  topics: string[];
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  featured?: boolean;
  initials: string;
  bio: string;
  education?: string;
  currentRole?: string;
  expertise?: string[];
  phone: string;
  whatsapp: string;
  email?: string;
  linkedin: string;
  github?: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface SiteContent {
  company: CompanyInfo;
  hero: HeroContent;
  about: AboutContent;
  services: ServiceCategory[];
  professionalProjects: ProfessionalProject[];
  githubRepositories: GitHubRepository[];
  founders: FounderProfile[];
  principles: PrincipleItem[];
}

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Founders", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export const DEFAULT_SITE_CONTENT: SiteContent = rawContent as SiteContent;

export const COMPANY_INFO = DEFAULT_SITE_CONTENT.company;
export const SERVICES = DEFAULT_SITE_CONTENT.services;
export const PROFESSIONAL_PROJECTS = DEFAULT_SITE_CONTENT.professionalProjects;
export const GITHUB_REPOSITORIES = DEFAULT_SITE_CONTENT.githubRepositories;
export const FOUNDERS = DEFAULT_SITE_CONTENT.founders;
export const PRINCIPLES = DEFAULT_SITE_CONTENT.principles;
