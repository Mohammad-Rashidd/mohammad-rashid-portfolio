import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "../../types/portfolio";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      to={`/works/${project.slug}`}
      className="group block min-w-0"
      aria-label={`View project: ${project.title}`}
    >
      {/* Project Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
        {!imageError ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} project preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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

        {/* View Project Icon */}
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-[var(--color-border)] bg-[var(--color-bg)] transition-colors duration-300 group-hover:bg-[var(--color-text)] group-hover:text-[var(--color-bg)]">
          <ArrowUpRight size={20} />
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
      <div className="h-px w-full origin-left scale-x-0 bg-[var(--color-text)] transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}

export default ProjectCard;
