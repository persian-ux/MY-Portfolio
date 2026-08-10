export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  type: "work" | "education" | "milestone";
}

export const TIMELINE: TimelineItem[] = [
  {
    id: "assoc-engineer",
    date: "06/2025 — 04/2026",
    title: "Associate Software Engineer (PERN | React)",
    organization: "Epoch Clan",
    description:
      "Developing and maintaining a business application and a full-stack reporting system, working across the PERN stack with a focus on secure, scalable architecture.",
    type: "work",
  },
  {
    id: "intern-engineer",
    date: "06/2025 — 10/2025",
    title: "Software Engineering Intern (React Native + React)",
    organization: "Epoch Clan",
    description:
      "Worked on a full-stack mobile application project integrating a React Native frontend with a Node.js + Express backend.",
    type: "work",
  },
  {
    id: "bsit",
    date: "2023 — Present",
    title: "BS in Information Engineering Technology",
    organization: "University of Lahore",
    description:
      "CGPA 3.68/4.0 (continuing, 6th semester complete). Focus areas: Mobile App Development, Full-Stack Web Development, AI Integration, Real-Time Data, and DevOps Engineering.",
    type: "education",
  },
  {
    id: "rag-chatbot",
    date: "Milestone",
    title: "RAG Chatbot & AI Receptionist",
    organization: "Independent Project",
    description:
      "Built a retrieval-augmented generation chatbot and AI receptionist that reduced customer response time by 40%.",
    type: "milestone",
  },
  {
    id: "fsc",
    date: "2021 — 2023",
    title: "F.Sc Pre-Engineering",
    organization: "Govt. Graduate College Township, Lahore",
    description:
      "Built a strong foundation in Mathematics, Physics, and Chemistry, developing analytical thinking and quantitative problem-solving skills.",
    type: "education",
  },
  {
    id: "matric",
    date: "2019 — 2021",
    title: "Matriculation — Science",
    organization: "Govt. High School Bagrain, Lahore",
    description:
      "Completed SSC with a Science specialization, building a foundation in scientific concepts and analytical thinking.",
    type: "education",
  },
];
