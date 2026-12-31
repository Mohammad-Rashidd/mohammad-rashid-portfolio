import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";

import { personalInfo } from "../../data/personal";
import Button from "../../components/ui/Button";

function Hero() {
  const [imageError, setImageError] = useState(false);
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
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center py-28"
    >
      <div className="page-container grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        {/* Left Content */}
        <motion.div
          className="order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Introduction */}
          <motion.p
            variants={itemVariants}
            className="mono-text mb-5 text-[var(--color-muted)]"
          >
            HELLO, I'M
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="display-heading text-[clamp(3.5rem,14vw,10rem)] leading-[0.85]"
          >
            MOHAMMAD
            <br />
            RASHID<span className="text-[var(--color-muted)]">.</span>
          </motion.h1>

          {/* Role */}
          <motion.h2
            variants={itemVariants}
            className="mt-8 font-mono text-sm font-medium tracking-[0.18em] sm:text-base"
          >
            {personalInfo.role.toUpperCase()}
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="body-text mt-5 max-w-lg text-sm leading-8 sm:text-base"
          >
            {personalInfo.shortDescription}
          </motion.p>

          {/* Availability */}
          {personalInfo.availability === true && (
            <motion.div
              variants={itemVariants}
              className="mt-8 inline-flex items-center gap-3 border border-[var(--color-border)] px-4 py-3"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

              <span className="mono-text">AVAILABLE FOR WORK</span>
            </motion.div>
          )}

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button to="/works" variant="primary">
              EXPLORE MY WORKS
              <ArrowDownRight size={16} />
            </Button>

            <Link
              to="/contact"
              className="mono-text border-b border-[var(--color-border)] pb-2 transition-colors hover:border-[var(--color-text)]"
            >
              GET IN TOUCH
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
          initial={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            ease: "easeOut",
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
        >
          <div className="relative w-full max-w-md">
            {/* Image frame */}
            <div className="relative aspect-[4/5] overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
              {!imageError ? (
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} - ${personalInfo.role}`}
                  onError={() => setImageError(true)}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <span className="display-heading text-8xl text-[var(--color-muted)]">
                    MR
                  </span>

                  <span className="mono-text text-[var(--color-muted)]">
                    PROFILE IMAGE
                  </span>
                </div>
              )}
            </div>

            {/* Image caption */}
            <div className="mt-4 flex items-center justify-between">
              <span className="mono-text text-[var(--color-muted)]">
                {personalInfo.location}
              </span>

              <span className="mono-text text-[var(--color-muted)]">
                PORTFOLIO / 2026
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
