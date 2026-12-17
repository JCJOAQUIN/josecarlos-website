export type ServiceCategory =
  | 'all'
  | 'software-development'
  | 'architecture'
  | 'consulting'
  | 'digital-transformation';

export interface ServiceCategoryOption {
  id: ServiceCategory;
  label: string;
}

export interface ServiceMetric {
  label: string;
  value: string;
}

export interface ServicesHeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  metrics: ServiceMetric[];
}

export interface ServiceOffering {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  stack: string[];
  featured?: boolean;
}

export interface ServiceProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  output: string;
}

export interface ServiceEngagementModel {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  recommendedFor: string;
}

export interface ServicesCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryRoute: string;
  secondaryLabel: string;
  secondaryRoute: string;
}