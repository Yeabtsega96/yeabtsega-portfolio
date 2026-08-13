export interface Project {
  id: string;
  slug: string;

  title: string;
  shortDescription: string;
 fullDescription: string;

  thumbnail: string;
  images: string[];
  video?: string;

  category: "Business" | "E-commerce" | "Dashboard" | "Landing Page";

  technologies: string[];

  features: string[];

  problem: string;
  solution: string;
  challenges: string[];

  githubUrl?: string;
  liveUrl?: string;

  featured: boolean;

  year: number;
  color: string;
}