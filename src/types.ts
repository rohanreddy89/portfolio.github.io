export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tags: string[];
  category: 'web' | 'fullstack';
  color: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  type: 'engineering' | 'analytics';
  color: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'programming' | 'tools' | 'analytics' | 'core';
  description: string;
  useCase: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  color: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details?: string;
}
