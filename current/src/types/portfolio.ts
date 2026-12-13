export type ProjectKind = "major" | "laboratory";
export type VerificationStatus = "verified" | "resume-verified" | "unverified";

export interface ProjectMetric {
  label: string;
  value: string;
  scope: "project" | "team";
  verification: VerificationStatus;
  context?: string;
}

export interface ProjectWorkflowStage {
  id: string;
  label: string;
  description: string;
}

export type ProjectVisualization = "graph" | "pipeline" | "vision" | "retrieval" | "model";

export interface ProjectCinematicMediaConfig {
  projectId: string;
  availability: "ready" | "unavailable";
  classification: "Conceptual cinematic illustration";
  poster: string;
  alt: string;
  webm: string;
  mp4: string;
  width: number;
  height: number;
  aspectRatio: string;
  duration: number;
  caption: string;
  description: string;
  fallback?: {
    unavailableMessage?: string;
  };
}

export interface Project {
  cinematic?: ProjectCinematicMediaConfig;
  slug: string;
  title: string;
  kind: ProjectKind;
  repositoryUrl: string;
  summary: string;
  domain: string;
  problem: string;
  solution: string;
  technologies: string[];
  architecture: string[];
  contribution?: string;
  metrics?: ProjectMetric[];
  workflow: ProjectWorkflowStage[];
  features: string[];
  evaluation?: string;
  visualization: ProjectVisualization;
  caseStudyFormat: "comprehensive" | "concise";
  verification: VerificationStatus;
  sourceNote: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface Achievement {
  id: "tcs-ai-hackathon" | "cicada-2025" | "leetcode";
  title: string;
  detail?: string;
  period?: string;
  category?: string;
  relatedProjectSlug?: string;
  verification: VerificationStatus;
}

export interface LeadershipExperience {
  role: string;
  period?: string;
  detail: string;
  verification: VerificationStatus;
}

export interface Certification {
  title: string;
  issuer: "AWS" | "IBM" | "Cisco";
  verification: VerificationStatus;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  imagePath?: string;
}

export interface EcosystemDomain {
  id: "generative-ai" | "agentic-ai" | "machine-learning" | "computer-vision" | "backend-retrieval" | "engineering-tools";
  number: string;
  title: string;
  shortLabel: string;
  description: string;
  skills: string[];
  projectSlugs: string[];
}
