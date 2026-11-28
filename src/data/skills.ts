export type SkillCategory = "Frontend" | "Backend" | "Mobile" | "DevOps & Cloud";

export interface Skill {
  name: string;
  category: SkillCategory;
  description: string;
  color: string;
}

export const SKILLS: Skill[] = [
  // DevOps & Cloud — primary focus
  { name: "DevOps", category: "DevOps & Cloud", description: "Automating delivery, infrastructure, monitoring, and reliable operations.", color: "#22d3ee" },
  { name: "DevSecOps", category: "DevOps & Cloud", description: "Embedding security scanning, quality gates, and compliance into delivery pipelines.", color: "#a78bfa" },
  { name: "CI/CD", category: "DevOps & Cloud", description: "Building secure, repeatable build, test, release, and deployment workflows.", color: "#ef4444" },
  { name: "Docker", category: "DevOps & Cloud", description: "Containerized services for consistent, portable deployments.", color: "#38bdf8" },
  { name: "AWS", category: "DevOps & Cloud", description: "Cloud infrastructure, storage, compute, networking, and managed services.", color: "#f59e0b" },
  { name: "GitHub Actions", category: "DevOps & Cloud", description: "Automated builds, tests, security checks, and deployments.", color: "#c084fc" },
  { name: "Jenkins", category: "DevOps & Cloud", description: "Automated CI/CD pipelines for reliable, repeatable releases.", color: "#ef4444" },
  { name: "Linux", category: "DevOps & Cloud", description: "Server administration, scripting, and production environment management.", color: "#facc15" },
  { name: "SonarQube", category: "DevOps & Cloud", description: "Continuous code quality and security analysis.", color: "#22d3ee" },
  { name: "Nginx", category: "DevOps & Cloud", description: "High-performance reverse proxying and load balancing.", color: "#4ade80" },
  { name: "Git / GitHub", category: "DevOps & Cloud", description: "Version control, collaboration, and release workflows.", color: "#f97316" },
  // Frontend
  { name: "React", category: "Frontend", description: "Building fast, component-driven interfaces with modern hooks & patterns.", color: "#61dafb" },
  { name: "TypeScript", category: "Frontend", description: "Type-safe application code for maintainable, scalable frontends.", color: "#3b82f6" },
  { name: "JavaScript", category: "Frontend", description: "Core language powering interactive, dynamic web experiences.", color: "#f7df1e" },
  { name: "HTML", category: "Frontend", description: "Semantic, accessible markup as the foundation of every product.", color: "#f97316" },
  { name: "CSS", category: "Frontend", description: "Pixel-perfect, responsive layouts and expressive motion design.", color: "#38bdf8" },
  { name: "Tailwind CSS", category: "Frontend", description: "Utility-first styling for rapid, consistent, premium UI systems.", color: "#22d3ee" },
  // Backend
  { name: "Node.js", category: "Backend", description: "Scalable server runtimes powering APIs and real-time services.", color: "#84cc16" },
  { name: "Express.js", category: "Backend", description: "Lightweight, flexible REST API architecture and middleware.", color: "#a3a3a3" },
  { name: "REST APIs", category: "Backend", description: "Designing clean, secure, well-documented service contracts.", color: "#8b5cf6" },
  { name: "PostgreSQL", category: "Backend", description: "Relational data modelling with structured, reliable persistence.", color: "#60a5fa" },
  // Mobile
  { name: "React Native", category: "Mobile", description: "Cross-platform native mobile apps from a single codebase.", color: "#7c5cff" },
  { name: "Expo", category: "Mobile", description: "Rapid mobile build & deployment pipelines for iOS & Android.", color: "#e5e5e5" },
  { name: "Firebase", category: "Mobile", description: "Realtime databases, auth, and cloud functions for mobile apps.", color: "#f59e0b" },
];

export const SKILL_CATEGORIES: SkillCategory[] = ["DevOps & Cloud", "Frontend", "Backend", "Mobile"];
