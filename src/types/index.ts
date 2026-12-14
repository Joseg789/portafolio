import type { Technology } from "../data/technologyLogos";

export interface Project {
  slug: string;
  category: "client" | "training";
  period?: string;
  screenshots: { desktop: string; mobile: string };
  study: { challenge: string; solution: string; result: string };
  title: string;
  description: string;
  technologies: Technology[];
  art?: "schedule" | "elite" | "movement" | "shop";
  url: string;
  requiresAccess?: boolean;
  repositories: Record<string, string>;
}

export interface SkillCategory {
  category: string;
  items: Technology[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
}

export interface NavLink {
  label: string;
  id: string;
}
