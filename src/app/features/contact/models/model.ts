export type ContactSubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface ContactInquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck?: boolean;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message: string;
  provider: 'web3forms' | 'fallback';
}

export interface ContactChannelItem {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  copyable?: boolean;
}

export interface ContactHeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  availability: string;
}

export interface ContactCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryRoute: string;
  secondaryLabel: string;
  secondaryRoute: string;
}