// Personal information
export interface PersonalInfo {
  name: string;
  role: string;
  shortDescription: string;
  location: string;
  email?: string;
  phone?: string;
  profileImage: string;
  resumeUrl: string;
  availability?: boolean;
}

// Navigation links
export interface NavigationLink {
  label: string;
  path: string;
}

// Project information
export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  technologies: string[];
  thumbnail: string;
  images: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  status: "completed" | "in-progress" | "coming-soon";
  year: number;
}

// Services
export interface Service {
  id: number;
  title: string;
  description: string;
  skills: string[];
}

// Skills
export interface SkillCategory {
  id: number;
  title: string;
  skills: string[];
}

// Education
export interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  startYear: number;
  endYear: number;
  description?: string;
}

// FAQ
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// Social media links
export interface SocialLink {
  name: string;
  url: string;
}
