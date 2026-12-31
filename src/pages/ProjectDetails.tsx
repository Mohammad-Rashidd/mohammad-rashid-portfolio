import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";

import { getProjectBySlug } from "../data/projects";
import Button from "../components/ui/Button";

function ProjectDetails() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <section className="page-container min-h-screen section-spacing min-w-0">
        <h1 className="display-heading break-words text-5xl sm:text-7xl">
          PROJECT NOT FOUND
        </h1>

        <p className="body-text mt-5 text-[var(--color-muted)]">
          The project you're looking for doesn't exist.
        </p>

        <div className="mt-8">
          <Button to="/works" variant="outline">
            <ArrowLeft size={16} />
            BACK TO WORKS
          </Button>
        </div>
      </section>
    );
  }

  return (
    <article className="page-container min-w-0 min-h-screen section-spacing">
      <Link
        to="/works"
        className="mono-text mb-12 inline-flex max-w-full items-center gap-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
      >
        <ArrowLeft size={16} />
        BACK TO ALL WORKS
      </Link>

      <div className="mb-12 min-w-0">
        <p className="mono-text mb-4 break-words text-sm text-[var(--color-muted)]">
          {project.category} / {project.year}
        </p>

        <h1 className="display-heading break-words text-[clamp(3rem,12vw,8rem)] leading-[0.95]">
          {project.title}
        </h1>

        <p className="body-text mt-6 max-w-3xl break-words text-base leading-8 text-[var(--color-muted)]">
          {project.shortDescription}
        </p>
      </div>

      <div className="mb-16 min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
        <img
          src={project.thumbnail}
          alt={`${project.title} main preview`}
          className="block h-auto max-h-[650px] w-full object-cover"
        />
      </div>

      <div className="grid min-w-0 gap-12 border-b border-[var(--color-border)] pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div className="min-w-0">
          <p className="mono-text mb-5 text-sm text-[var(--color-muted)]">
            01 / PROJECT OVERVIEW
          </p>

          <h2 className="display-heading mb-6 break-words text-4xl sm:text-5xl">
            ABOUT THE PROJECT
          </h2>

          <p className="body-text break-words leading-8 text-[var(--color-muted)]">
            {project.overview}
          </p>
        </div>

        <div className="min-w-0">
          <p className="mono-text mb-5 text-sm text-[var(--color-muted)]">
            02 / TECHNOLOGIES
          </p>

          <h2 className="display-heading mb-6 break-words text-4xl sm:text-5xl">
            TECH STACK
          </h2>

          <div className="flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="mono-text max-w-full break-words border border-[var(--color-border)] px-3 py-3 text-xs sm:px-4 sm:text-sm"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>

      {project.images.length > 0 && (
        <section className="min-w-0 py-16">
          <p className="mono-text mb-5 text-sm text-[var(--color-muted)]">
            03 / VISUALS
          </p>

          <h2 className="display-heading mb-10 break-words text-4xl sm:text-5xl">
            PROJECT GALLERY
          </h2>

          <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
            {project.images.map((image, index) => (
              <div
                key={image}
                className="min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                <img
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  loading="lazy"
                  className="block h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="min-w-0 border-t border-[var(--color-border)] py-12">
        <p className="mono-text mb-6 text-sm text-[var(--color-muted)]">
          04 / EXPLORE PROJECT
        </p>

        <div className="flex min-w-0 flex-wrap gap-4">
          {project.liveUrl && (
            <Button href={project.liveUrl}>
              <ExternalLink size={16} />
              LIVE PROJECT
              <ArrowUpRight size={16} />
            </Button>
          )}

          {project.githubUrl && (
            <Button href={project.githubUrl} variant="outline">
              VIEW SOURCE CODE
              <ArrowUpRight size={16} />
            </Button>
          )}
        </div>
      </section>

      <div className="flex min-w-0 justify-center border-t border-[var(--color-border)] pt-12">
        <Button to="/works" variant="outline" className="max-w-full">
          <ArrowLeft size={16} />
          EXPLORE MORE PROJECTS
        </Button>
      </div>
    </article>
  );
}

export default ProjectDetails;
