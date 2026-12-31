import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import SectionHeading from "../../components/ui/SectionHeading";
import ProjectCard from "../../components/ui/ProjectCard";
import Button from "../../components/ui/Button";

import { featuredProjects } from "../../data/projects";

function FeaturedWorks() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.18,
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
    <section id="featured-works" className="page-container section-spacing">
      {/* Section Heading */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <SectionHeading
          title="FEATURED WORKS"
          subtitle="SELECTED PROJECTS / 2026"
          className="text-center"
        />
      </motion.div>

      {/* Project Grid */}
      <motion.div
        className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {featuredProjects.map((project) => (
          <motion.div key={project.id} variants={itemVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      {/* All Works Button */}
      <motion.div
        className="mt-14 flex justify-center"
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <Button to="/works">
          VIEW ALL WORKS
          <ArrowRight size={16} />
        </Button>
      </motion.div>
    </section>
  );
}

export default FeaturedWorks;
