export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  problem: string;
  approach: string;
  features: string[];
  tech: string[];
  accent: string;
  variant: 'dashboard' | 'interactive' | 'brand' | 'api' | 'booking';
  githubUrl: string;
  liveUrl: string;
  image?: string;
}

export interface Skill {
  name: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export interface JourneyItem {
  year: string;
  title: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  highlight: boolean;
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  year: string;
  url: string;
}
