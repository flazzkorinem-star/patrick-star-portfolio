export type LinkItem = {
  label: string;
  url: string;
};

export type ProjectLinkSet = {
  demo: string;
  github: string;
  article: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  published: boolean;
  featured: boolean;
  order: number;
  teamProject: boolean;
  projectContext: string;
  oneLiner: string;
  summary: string;
  problem: string;
  conceptLabel: "Product" | "Concept";
  concept: string;
  featuresLabel: "Features" | "Experience";
  features: string[];
  technicalContext: string[];
  visualDirection: string;
  date: string;
  role: string;
  contributions: string[];
  background: string;
  keyDecisions: string[];
  tradeoffs: string[];
  process: string;
  outcome: string;
  metrics: string[];
  limitations: string[];
  learnings: string[];
  links: ProjectLinkSet;
  gallery: string[];
  editorNotes: string[];
};

export type Profile = {
  name: string;
  role: string;
  headline: string;
  shortBio: string;
  about: string[];
  location: string;
  availability: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  otherLinks: LinkItem[];
  resumeDownloadEnabled: boolean;
  resumePdfPath: string;
};

export type ResumeEntry = {
  organization: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
};

export type ResumeContent = {
  summary: string;
  experience: ResumeEntry[];
  education: ResumeEntry[];
  selectedProjectSlugs: string[];
  skills: string[];
  tools: string[];
  certifications: string[];
  awards: string[];
  languages: string[];
};

export type SiteContent = {
  title: string;
  englishTitle: string;
  description: string;
  projectEyebrow: string;
  aboutNote: string;
  footerNote: string;
};

export type DraftTemplate = {
  id: string;
  published: false;
  title: string;
  fields: string[];
};
