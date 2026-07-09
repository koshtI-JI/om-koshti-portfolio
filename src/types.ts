export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  metrics?: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  problem?: string;
  role?: string;
  approach?: string;
  challenges?: string;
  solution?: string;
  result?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string[];
  tech: string[];
  logo?: string;
}

export interface Skill {
  id: string;
  name: string;
  icon: any; // Lucide icon type
  category: 'Frontend' | 'Backend' | 'Tools' | 'Language';
}
