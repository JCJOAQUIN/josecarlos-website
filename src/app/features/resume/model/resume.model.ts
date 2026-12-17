export interface ResumeHighlight {
  label: string;
  value: string;
}

export interface ResumeCvAction {
  label: string;
  href: string;
  fileName?: string;
  download?: boolean;
  secondaryLabel: string;
  secondaryRoute: string;
}

export interface ResumeHeroContent {
  eyebrow: string;
  name: string;
  roleTitle: string;
  location: string;
  summary: string;
  highlights: ResumeHighlight[];
  cvAction: ResumeCvAction;
}

export interface ResumeExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  locationOrMode: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface ResumeSkillGroup {
  id: string;
  category: string;
  skills: string[];
}

export interface ResumeEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface ResumeCertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail?: string;
}

export interface ResumeCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryRoute: string;
  secondaryLabel: string;
  secondaryRoute: string;
}