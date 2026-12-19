export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "weblenses",
    name: "WebLens",
    category: "AI-Powered Tool",
    description:
      "WebLens is an innovative AI-powered website UI prompt generator that transforms website designs into actionable development prompts. It enables developers and designers to analyze UI components, extract design patterns, and generate precise prompts for recreating or iterating on web interfaces, streamlining the design-to-development workflow.",
    image: "/images/project-weblens.png",
    tech: ["React", "Tailwind CSS", "AI/ML", "JavaScript"],
    github: "#",
    demo: "https://weblenses.netlify.app/",
    featured: true,
  },
  {
    id: "detox",
    name: "Detox",
    category: "Digital Experience Platform",
    description:
      "Detox is a premium digital experiences platform that showcases cutting-edge web design and interactive animations. Built with modern frontend technologies, it features smooth scroll-triggered animations, 3D visuals, and immersive user interfaces that demonstrate the pinnacle of creative web development and digital storytelling.",
    image: "/images/project-detox.png",
    tech: ["React", "Three.js", "GSAP", "Tailwind CSS", "JavaScript"],
    github: "#",
    demo: "https://detox-2trz.vercel.app/",
    featured: true,
  },
  {
    id: "solvit-labs",
    name: "Solvit Labs",
    category: "Digital Solutions Agency",
    description:
      "Solvit Labs creates high-performance websites, mobile applications, AI solutions, UI/UX experiences, and immersive 3D digital products. Engineered to perform, the platform showcases a diverse portfolio of digital solutions built with modern technologies, focusing on scalability, user experience, and innovative design patterns.",
    image: "/images/project-solvit-labs.png",
    tech: ["React", "Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    github: "#",
    demo: "https://solvit-self.vercel.app/",
    featured: true,
  },
  {
    id: "nouman-academy",
    name: "Nouman Science Academy",
    category: "Academy Management System",
    description:
      "A full-stack academy management platform for Nouman Science Academy with secure authentication and dedicated dashboards for students, teachers, and course data — streamlining academic operations, attendance tracking, and performance management.",
    image: "/images/project-nouman-academy.png",
    tech: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
    github: "https://github.com/persian-ux",
    demo: "https://nouman-academy.vercel.app/",
  },
  {
    id: "shield-siem-lite",
    name: "Shield SIEM Lite",
    category: "Security Monitoring Dashboard",
    description:
      "A lightweight security information and event management dashboard for monitoring threats, security events, analytics, and system activity through an interactive operations interface.",
    image: "/images/project-shield-siem-lite.png",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "#",
    demo: "https://shield-siem.vercel.app/",
  },
  {
    id: "fyp-football-academy",
    name: "Sportsphere — Football Academy Management System",
    category: "Full-Stack Academy Management",
    description:
      "A comprehensive full-stack football academy management system built as a Final Year Project. The frontend uses React with Vite for a fast, modern interface, while the backend is powered by Django with REST API — together providing complete modules for student management, coach administration, team scheduling, and academy operations.",
    image: "/images/project-sportsphere.png",
    tech: ["React", "Vite", "Django", "Python", "MySQL", "REST API"],
    github: "https://github.com/persian-ux/FYP-Football-Academy-Frontend",
    demo: "https://sportspheres.vercel.app/",
  },
];
