export type LinkKind = "live" | "repo" | "other";

export interface ProjectLink {
  label: string;
  url: string;
  kind: LinkKind;
}

export interface Socials {
  github?: string;
  linkedin?: string;
  facebook?: string;
  twitter?: string;
  website?: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  bio: string;
  bioSecondary: string;
  education: string;
  location: string;
  email: string;
  resumeUrl: string;
  avatar: string;
  available: boolean;
  focusAreas: string[];
  socials: Socials;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  focus: string;
  description: string;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  links: ProjectLink[];
  featured: boolean;
  published: boolean;
  year: string;
  order: number;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  category: string;
  order: number;
}

export interface PortfolioData {
  profile: Profile;
  stats: Stat[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
}
