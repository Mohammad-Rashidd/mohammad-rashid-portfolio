import type { SkillCategory } from "../types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    title: "FRONTEND",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
    ],
  },
  {
    id: 2,
    title: "BACKEND",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: 3,
    title: "DATABASE",
    skills: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    id: 4,
    title: "TOOLS & WORKFLOW",
    skills: ["Git", "GitHub", "Docker", "Postman", "Vite", "npm"],
  },
];
