import { motion, useReducedMotion } from "motion/react";

import SectionHeading from "../components/ui/SectionHeading";
import ProjectCard from "../components/ui/ProjectCard";
import { allProjects } from "../data/projects";

function Works() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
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

  return (
    <section className="page-container min-h-screen section-spacing">
      {/* Page Heading */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <SectionHeading
          title="ALL WORKS"
          subtitle="MY PROJECTS / SELECTED CREATIONS"
          className="text-center"
        />
      </motion.div>

      {/* Introduction */}
      <motion.div
        className="mb-12 max-w-2xl"
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="body-text leading-8 text-[var(--color-muted)]">
          A collection of projects I've built using modern web technologies,
          focusing on functionality, performance and user experience.
        </p>
      </motion.div>

      {/* Project Grid */}
      {allProjects.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {allProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.p
          className="body-text py-20 text-center text-[var(--color-muted)]"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Projects will be added here soon.
        </motion.p>
      )}
    </section>
  );
}

export default Works;
