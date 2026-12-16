export type ProjectCategory =
  | 'all'
  | 'fullstack'
  | 'backend'
  | 'data-etl'
  | 'mobile';

export type ProjectStatus = 'completed' | 'in-progress' | 'enterprise';

export type ProjectVisibility =
  | 'public-repo'
  | 'sanitized-repo'
  | 'private-enterprise'
  | 'local-mobile';

export interface ProjectCategoryOption {
  id: ProjectCategory;
  label: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PortfolioHeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  metrics: ProjectMetric[];
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  visibility: ProjectVisibility;
  visibilityLabel: string;
  role: string;
  organization: string;
  period: string;
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  outcomes: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  referenceUrl?: string;
  referenceLabel?: string;
  confidentialityNote?: string;
}

export interface PortfolioCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryRoute: string;
  secondaryLabel: string;
  secondaryRoute: string;
}