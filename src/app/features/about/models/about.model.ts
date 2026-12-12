export interface AboutHeroContent {
  badge: string;
  title: string;
  highlight: string;
  lead: string;
  paragraphs: string[];
  focusAreas: {
    label: string;
    value: string;
  }[];
  location: string;
  availability: string;
}

export type TimelineCategory = 'experience' | 'education' | 'certification';

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  period: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  stack?: string[];
}

export interface EngineeringPrinciple {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface AboutCtaContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: {
    label: string;
    route: string;
  };
  secondaryAction: {
    label: string;
    route: string;
  };
}