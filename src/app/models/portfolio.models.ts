export type Lang = 'es' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectCategory =
  | 'all'
  | 'web-cloud'
  | 'security'
  | 'systems-cli'
  | 'private';

export type ProjectVisibility =
  | 'live'
  | 'open-source'
  | 'private-case-study'
  | 'in-progress';

export type DiagramId = 'horarios' | 'piscineros' | 'inventory';

export interface AdrDecision {
  decision: LocalizedText;
  rationale: LocalizedText;
}

export interface MetricItem {
  value: string;
  label: LocalizedText;
}

export interface TerminalPreview {
  command: string;
  output: string[];
}

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  primary?: boolean;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  period: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  visibility: ProjectVisibility;
  stack: string[];
  metrics?: MetricItem[];
  adrs?: AdrDecision[];
  diagramId?: DiagramId;
  terminal?: TerminalPreview;
  links?: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  location: string;
  current?: boolean;
  highlights: LocalizedText[];
  stack?: string[];
}

export interface PillarItem {
  id: string;
  tag: string;
  title: LocalizedText;
  description: LocalizedText;
  focus: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}
