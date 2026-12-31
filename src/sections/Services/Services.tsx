import { motion, useReducedMotion } from "motion/react";

import SectionHeading from "../../components/ui/SectionHeading";
import Accordion from "../../components/ui/Accordion";
import { services } from "../../data/services";

function Services() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="page-container section-spacing">
      {/* Section Heading */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <SectionHeading
          title="WHAT I DO"
          subtitle="SERVICES / EXPERTISE"
          className="text-center !mb-6"
        />
      </motion.div>

      {/* Services Accordion */}
      <motion.div
        className="grid grid-cols-1 gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {services.map((service) => (
          <motion.div key={service.id} variants={itemVariants}>
            <Accordion title={service.title}>
              <div className="grid gap-6 py-4 md:grid-cols-[1fr_auto] md:items-start">
                <p className="body-text max-w-2xl text-[var(--color-muted)]">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                  {service.skills.map((skill) => (
                    <span
                      key={skill}
                      className="mono-text border border-[var(--color-border)] px-3 py-2 text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Accordion>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;
