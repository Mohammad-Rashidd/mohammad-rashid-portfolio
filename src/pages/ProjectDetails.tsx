import { Link, Navigate, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { getProjectBySlug } from "../data/projects";
import Button from "../components/ui/Button";

function ProjectDetails() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const shouldReduceMotion = useReducedMotion();

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  return (
    <article className="page-container min-w-0 min-h-screen section-spacing">
      {/* Back Navigation */}
      <motion.div variants={revealVariants} initial="hidden" animate="visible">
        <Link
          to="/works"
          className="mono-text mb-12 inline-flex max-w-full items-center gap-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
        >
          <ArrowLeft size={16} />
          BACK TO ALL WORKS
        </Link>
      </motion.div>

      {/* Project Introduction */}
      <motion.div
        className="mb-12 min-w-0"
        variants={revealVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: shouldReduceMotion ? 0 : 0.1 }}
      >
        <p className="mono-text mb-4 break-words text-sm text-[var(--color-muted)]">
          {project.category} / {project.year}
        </p>

        <h1 className="display-heading break-words text-[clamp(3rem,12vw,8rem)] leading-[0.95]">
          {project.title}
        </h1>

        <p className="body-text mt-6 max-w-3xl break-words text-base leading-8 text-[var(--color-muted)]">
          {project.shortDescription}
        </p>
      </motion.div>

      {/* Main Project Image */}
      <motion.div
        className="mb-16 min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]"
        variants={revealVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: shouldReduceMotion ? 0 : 0.2 }}
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} main preview`}
          className="block h-auto max-h-[650px] w-full object-cover"
        />
      </motion.div>

      {/* Project Overview and Technologies */}
      <div className="grid min-w-0 gap-12 border-b border-[var(--color-border)] pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <motion.div
          className="min-w-0"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="mono-text mb-5 text-sm text-[var(--color-muted)]">
            01 / PROJECT OVERVIEW
          </p>

          <h2 className="display-heading mb-6 break-words text-4xl sm:text-5xl">
            ABOUT THE PROJECT
          </h2>

          <p className="body-text break-words leading-8 text-[var(--color-muted)]">
            {project.overview}
          </p>
        </motion.div>

        <motion.div
          className="min-w-0"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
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
        </motion.div>
      </div>

      {/* Project Gallery */}
      {project.images.length > 0 && (
        <section className="min-w-0 py-16">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="mono-text mb-5 text-sm text-[var(--color-muted)]">
              03 / VISUALS
            </p>

            <h2 className="display-heading mb-10 break-words text-4xl sm:text-5xl">
              PROJECT GALLERY
            </h2>
          </motion.div>

          <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
            {project.images.map((image, index) => (
              <motion.div
                key={image}
                className="min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]"
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <img
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  loading="lazy"
                  className="block h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Project Links */}
      <motion.section
        className="min-w-0 border-t border-[var(--color-border)] py-12"
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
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
      </motion.section>

      {/* Explore More */}
      <motion.div
        className="flex min-w-0 justify-center border-t border-[var(--color-border)] pt-12"
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <Button to="/works" variant="outline" className="max-w-full">
          <ArrowLeft size={16} />
          EXPLORE MORE PROJECTS
        </Button>
      </motion.div>
    </article>
  );
}

export default ProjectDetails;
