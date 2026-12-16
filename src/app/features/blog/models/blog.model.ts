export type BlogCategory = 'all' | 'backend-dotnet' | 'data-etl' | 'frontend-angular' | 'architecture';

export interface BlogCategoryOption {
  id: BlogCategory;
  label: string;
}

export interface BlogMetric {
  label: string;
  value: string;
}

export interface BlogHeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  metrics: BlogMetric[];
}

export interface BlogCodeSnippet {
  language: string;
  filename?: string;
  code: string;
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  codeSnippet?: BlogCodeSnippet;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<BlogCategory, 'all'>;
  categoryLabel: string;
  publishedAt: string;
  readingTimeMinutes: number;
  featured: boolean;
  summary: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogArticleSection[];
  relatedRepoUrl?: string;
  relatedRepoLabel?: string;
}

export interface BlogCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryRoute: string;
  secondaryLabel: string;
  secondaryRoute: string;
}