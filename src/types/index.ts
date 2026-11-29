export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  client?: string;
  category: string;
  year: string;
  overview: string;
  bulletPoints: string[];
  techStack: string[];
  images: {
    hero: string;
    thumbnails: string[];
  };
  metrics: { label: string; value: string }[];
  architectureHighlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  hasInteractiveSimulator?: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  badgeText: string;
  description: string;
  verified: boolean;
  verifyUrl?: string;
}

export interface EducationMilestone {
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface TechnicalSkillCategory {
  category: string;
  number: string;
  description: string;
  skills: { name: string; level: string; tag: string }[];
}
