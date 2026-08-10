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
    id: "sportsphere-academy",
    name: "SportSphere Academy",
    category: "Academy Management System",
    description:
      "A full-stack football academy management platform with an AI-powered chatbot, live blogs/news feeds, and complete modules for student & teacher data, match scheduling, and academy operations.",
    image: "/images/project-academy.jpg",
    tech: ["React", "Tailwind CSS", "Django", "MySQL", "AI Chatbot"],
    github: "https://github.com/persian-ux",
    demo: "#",
    featured: true,
  },
  {
    id: "mafbis",
    name: "MAFBIS — Enterprise Report System",
    category: "Centralized Report Management System",
    description:
      "An enterprise backend and dashboard for managing reports, vendors, users, permissions, document generation, and distribution — secured with role-based JWT authentication and structured PostgreSQL schemas.",
    image: "/images/project-mafbis.jpg",
    tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "JWT"],
    github: "https://github.com/persian-ux",
    demo: "#",
    featured: true,
  },
  {
    id: "study-academy",
    name: "Study Academy Management",
    category: "Academy Management System",
    description:
      "A full-stack academic management system with secure authentication and dedicated dashboards for students, teachers, and course data — improving course management efficiency by 30%.",
    image: "/images/project-study.jpg",
    tech: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
    github: "https://github.com/persian-ux",
    demo: "https://nouman-academy.vercel.app/",
  },
  {
    id: "zen-life",
    name: "Zen-Life — Wellness App",
    category: "Mobile Application",
    description:
      "A wellness-focused React Native application featuring productivity tools and habit-tracking components designed to improve focus, mental health, and daily routines.",
    image: "/images/project-zenlife.jpg",
    tech: ["React Native", "Expo", "Firebase"],
    github: "https://github.com/persian-ux",
    demo: "#",
  },
  {
    id: "medicine-reminder",
    name: "Medicine Reminder",
    category: "Web Application",
    description:
      "A lightweight web app that helps users manage medication schedules with smart reminders and a friendly interface, improving daily health tracking and consistency.",
    image: "/images/project-medicine.jpg",
    tech: ["React", "Firebase"],
    github: "https://github.com/persian-ux",
    demo: "#",
  },
  {
    id: "sports-academy-flask",
    name: "Sports Academy Management",
    category: "Web Application",
    description:
      "A web-based system for managing sports academy activities including student registration, scheduling, and administrative workflows.",
    image: "/images/project-sports.jpg",
    tech: ["Flask", "Python", "MySQL", "HTML", "CSS"],
    github: "https://github.com/persian-ux",
    demo: "#",
  },
];
