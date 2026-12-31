import type { Service } from "../types/portfolio";

export const services: Service[] = [
  {
    id: 1,
    title: "FULL-STACK WEB DEVELOPMENT",
    description:
      "Building complete web applications with responsive React frontends, Node.js backends and MongoDB databases.",
    skills: ["React", "TypeScript", "Node.js", "Express.js"],
  },
  {
    id: 2,
    title: "BACKEND DEVELOPMENT & API DESIGN",
    description:
      "Developing structured REST APIs with authentication, validation, error handling and maintainable backend architecture.",
    skills: ["Node.js", "Express.js", "REST API", "JWT"],
  },
  {
    id: 3,
    title: "DATABASE DESIGN & MANAGEMENT",
    description:
      "Designing and managing structured databases with efficient data models, relationships and queries.",
    skills: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    id: 4,
    title: "RESPONSIVE FRONTEND DEVELOPMENT",
    description:
      "Creating accessible, responsive and user-friendly interfaces that work across desktop, tablet and mobile devices.",
    skills: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
];
