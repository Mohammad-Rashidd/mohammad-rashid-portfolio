import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    id: 1,
    slug: "asma-ul-husna",
    title: "Asma Ul Husna",
    category: "Full-Stack Web Application",

    shortDescription:
      "An interactive web application showcasing the 99 Names of Allah with Arabic text, meanings, transliterations and audio playback.",

    overview:
      "Asma Ul Husna is a responsive web application designed to help users explore and learn the 99 Names of Allah. It provides Arabic names, English transliterations, meanings and audio playback in an accessible interface.",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],

    thumbnail: "/images/projects/asma-ul-husna/thumbnail.webp",

    images: [
      "/images/projects/asma-ul-husna/home.webp",
      "/images/projects/asma-ul-husna/details.webp",
    ],

    liveUrl: "https://asma-ul-husna-beige.vercel.app/",

    githubUrl: "https://github.com/Mohammad-Rashidd/asma-ul-husna.git",

    featured: true,
    status: "completed",
    year: 2026,
  },
];

// Return all featured projects for the homepage.
export const featuredProjects = projects.filter((project) => project.featured);

// Return all projects for the Works page.
export const allProjects = projects;

// Find a project using its URL slug.
export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
