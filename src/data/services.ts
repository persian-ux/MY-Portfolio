export interface Service {
  id: string;
  title: string;
  description: string;
  icon: "code" | "smartphone" | "server" | "cloud" | "sparkles" | "globe";
}

export const SERVICES: Service[] = [
  {
    id: "cloud-devops",
    title: "Cloud & DevSecOps",
    description:
      "Docker, AWS, CI/CD pipelines, infrastructure automation, security scanning, and secure deployment workflows for reliable cloud operations.",
    icon: "cloud",
  },
  {
    id: "web-development",
    title: "PERN Stack SaaS Development",
    description:
      "Secure, scalable SaaS applications using React, Node.js, Express, and PostgreSQL — built for performance, reliability, and long-term maintainability.",
    icon: "code",
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications using React Native and Expo, delivering native-quality experiences on iOS and Android from one codebase.",
    icon: "smartphone",
  },
  {
    id: "backend-api",
    title: "Backend & API Development",
    description:
      "Secure REST APIs, authentication systems, database architecture, and scalable backend services built to handle real-world business logic.",
    icon: "server",
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    description:
      "AI-powered chatbots, RAG-based assistants, and intelligent feature integrations that automate workflows and elevate user engagement.",
    icon: "sparkles",
  },
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Modern, responsive websites optimized for performance, accessibility, and SEO — designed to convert visitors into clients.",
    icon: "globe",
  },
];
