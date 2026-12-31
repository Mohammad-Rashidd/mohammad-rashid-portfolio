import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { Project } from "../../types/portfolio";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link
      to={`/works/${project.slug}`}
      className="group block min-w-0"
      aria-label={`View project: ${project.title}`}
    >
      {/* Project Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
        {!imageError ? (
          <motion.img
            src={project.thumbnail}
            alt={`${project.title} project preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <span className="mono-text text-[var(--color-muted)]">
              PROJECT PREVIEW
            </span>

            <span className="display-heading break-words text-center text-3xl">
              {project.title}
            </span>
          </div>
        )}

        {/* Dark Hover Overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/45 group-focus-visible:bg-black/45"
          aria-hidden="true"
        />

        {/* View Project Icon */}
        <motion.div
          className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white text-black transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-focus-visible:rotate-45"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.12 }}
          aria-hidden="true"
        >
          <ArrowUpRight size={22} />
        </motion.div>

        {/* Hover Reveal Content */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <span className="mono-text text-xs tracking-widest text-white/70">
            EXPLORE PROJECT
          </span>

          <h3 className="display-heading mt-2 text-3xl text-white sm:text-4xl">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Project Information */}
      <div className="flex min-w-0 items-start justify-between gap-3 py-5">
        <div className="min-w-0 flex-1">
          <p className="mono-text mb-2 text-[var(--color-muted)]">
            {project.category}
          </p>

          <h3 className="display-heading break-words text-3xl sm:text-4xl">
            {project.title}
          </h3>

          <p className="mt-2 max-w-md break-words text-sm leading-6 text-[var(--color-muted)]">
            {project.shortDescription}
          </p>
        </div>

        <span className="mono-text shrink-0 text-[var(--color-muted)]">
          {project.year}
        </span>
      </div>

      {/* Bottom Border */}
      <div className="h-px w-full origin-left scale-x-0 bg-[var(--color-text)] transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
    </Link>
  );
}

export default ProjectCard;
