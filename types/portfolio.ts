export interface Experience {
  company: string;
  role: string;
  focus: string;
}

export interface Profile {
  name: string;
  role: string;
  education: string;
  stats: string[];
  experience: Experience[];
}

export interface ProjectLinks {
  [key: string]: string | undefined;
  live?: string;
  repo?: string;
  userRepo?: string;
  adminRepo?: string;
  serverRepo?: string;
  userApp?: string;
  frontendRepo?: string;
  clientSide?: string;
  serverSide?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  links: ProjectLinks;
  image?: string;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
}
