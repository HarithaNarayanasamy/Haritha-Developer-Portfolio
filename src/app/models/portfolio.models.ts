export interface NavItem {
  id: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  context: string;
}

export interface HeroData {
  name: string;
  location: string;
  headline: string;
  introduction: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  resumeUrl: string;
  resumeFileName: string;
  visualUrl: string;
  visualAlt: string;
  highlights: HeroMetric[];
}

export interface FocusArea {
  index: string;
  title: string;
  description: string;
}

export interface AboutData {
  sectionNumber: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  location: string;
  focusAreas: FocusArea[];
}

export type SkillCategoryKey =
  | 'all'
  | 'backend'
  | 'frontend'
  | 'database'
  | 'architecture'
  | 'ai'
  | 'cloud';

export interface SkillItem {
  name: string;
}

export interface SkillGroup {
  id: string;
  category: Exclude<SkillCategoryKey, 'all'>;
  categoryLabel: string;
  title: string;
  icon: 'server' | 'code' | 'database' | 'layers' | 'cpu' | 'cloud';
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  employmentType: string;
  duration: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  isAwaitingDetails?: boolean;
}

export type ProjectCategoryKey = 'all' | 'fullstack' | 'api' | 'ai';

export interface ArchitectureLayer {
  name: string;
  subtitle: string;
}

export interface ExternalAiIntegration {
  serviceName: string;
  integratedInto: string;
  headline: string;
  paragraphs: string[];
}

export interface ProjectScreenshotSlot {
  title: string;
  caption: string;
  imageUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategoryKey, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  icon?: 'layers' | 'briefcase' | 'cpu' | 'database' | 'code' | 'server';
  summary: string;
  architectureOverview: string;
  role: string;
  stackSummary?: string;
  technologies: string[];
  deliverables: string[];
  architectureLayers?: ArchitectureLayer[];
  architecturePatterns?: string[];
  externalAiIntegration?: ExternalAiIntegration;
  screenshotSlots?: ProjectScreenshotSlot[];
  screenshotUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export type CertificationPlatform = 'microsoft' | 'hackerrank' | 'greatlearning' | 'qtree';
export type CertificationFilterKey = 'all' | CertificationPlatform;

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: CertificationPlatform;
  platformLabel: string;
  credentialType?: string;
  highlights?: string[];
  featured?: boolean;
  verificationUrl?: string;
}

export type SocialPlatform = 'email' | 'github' | 'linkedin' | 'salesforce' | 'microsoft';

export interface SocialLink {
  label: string;
  platform: SocialPlatform;
  url: string;
  handle: string;
  subtitle?: string;
  isExternal: boolean;
}

export interface ContactData {
  sectionNumber: string;
  title: string;
  subtitle: string;
  name: string;
  email: string;
  location: string;
  resumeUrl: string;
  resumeFileName: string;
  socialLinks: SocialLink[];
}
