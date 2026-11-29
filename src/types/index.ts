export interface ArchitectureStep {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  technicalDetail: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  client?: string;
  category: string;
  year: string;
  overview: string;
  problemStatement: string;
  motivation: string;
  challenges: string[];
  implementationDetails: string[];
  bulletPoints: string[];
  techStack: string[];
  images: {
    hero: string;
    thumbnails: string[];
  };
  metrics: { label: string; value: string }[];
  architectureHighlights: string[];
  architecturePipeline: ArchitectureStep[];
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

// Engineering Constellation 3D Node Interface
export interface ConstellationNode {
  id: string;
  name: string;
  symbol: string;
  category: 'Core Languages' | 'Systems & DSA' | 'Web & Frameworks' | 'AI & Intelligence' | 'Tools & DevOps';
  level: 'Core Mastery' | 'Advanced' | 'Production' | 'Applied Research';
  experienceSummary: string;
  keyCapabilities: string[];
  associatedProjects: string[];
  x: number;
  y: number;
  z: number;
  connections: string[]; // Node IDs
}

// DSA Arena Data Models
export interface DsaPlatform {
  name: string;
  handle: string;
  profileUrl: string;
  badge: string;
  currentRating?: number | string;
  highestRating?: number | string;
  problemsSolved: number;
  globalRank?: string;
  contestsCount?: number;
  accentColor: string;
  verified: boolean;
  highlights: string[];
}

export interface DsaTopicStat {
  topic: string;
  count: number;
  percent: number;
  proficiency: 'Advanced' | 'Proficient' | 'Active';
}

export interface DsaArenaData {
  lastUpdated: string;
  summary: {
    totalSolved: number;
    activeStreak: string;
    contestsParticipated: number;
    highestContestRating: number;
    globalPercentile: string;
  };
  platforms: DsaPlatform[];
  topics: DsaTopicStat[];
  ratingHistory: { contest: string; rating: number; date: string }[];
}

// GitHub Universe Data Models
export interface GithubRepo {
  id: number;
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  topics: string[];
  isPrimary?: boolean;
}

export interface GithubUniverseData {
  username: string;
  profileUrl: string;
  publicReposCount: number;
  followersCount: number;
  followingCount: number;
  languages: { name: string; percentage: number; color: string }[];
  cachedRepos: GithubRepo[];
}
