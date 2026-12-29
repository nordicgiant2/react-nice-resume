export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  focusLine: string[];
  bio: string;
  location: string;
  email: string;
  /** Empty string until the single verified resume PDF is supplied in Milestone 5. */
  resumeUrl: string;
  resumeDownloadName: string;
  availabilityNote: string;
  socials: SocialLink[];
}

export type ArchNodeKind =
  | "client"
  | "gateway"
  | "service"
  | "database"
  | "cache"
  | "queue"
  | "ai";

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  kind: ArchNodeKind;
  /** Logical grid position on 0..100 x 0..100 viewBox space */
  x: number;
  y: number;
  responsibility: string;
  protocol: string;
  failureMode: string;
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  kind: "sync" | "async" | "data";
}

export interface TradeOffRow {
  decision: string;
  chosen: string;
  alternative: string;
  rationale: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  role: string;
  status: string;
  stack: string[];
  /** Explicitly flags draft architectural templates before Milestone 5 content integration. */
  isPlaceholder: boolean;
  problem: string;
  constraints: string[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  tradeOffs: TradeOffRow[];
  reliabilityNotes: string[];
  links: { label: string; href: string }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface EngineeringNote {
  id: string;
  title: string;
  kind: "Open Source" | "ADR" | "Write-up";
  date: string;
  summary: string;
  href: string;
}

export interface PortfolioData {
  profile: Profile;
  caseStudies: CaseStudy[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
  notes: EngineeringNote[];
}
