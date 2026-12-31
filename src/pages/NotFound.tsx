import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

function NotFound() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <main className="page-container flex min-h-screen flex-col items-center justify-center py-24 text-center">
      {/* Error Code */}
      <motion.p
        variants={reveal}
        initial="hidden"
        animate="visible"
        className="mb-6 font-mono text-sm tracking-[0.3em] text-[var(--color-muted)]"
      >
        ERROR / 404
      </motion.p>

      <motion.h1
        initial={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.9 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        className="display-heading text-[clamp(7rem,22vw,16rem)] leading-[0.8]"
      >
        404
      </motion.h1>

      {/* Message */}
      <motion.div
        variants={reveal}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        className="mt-12 max-w-xl"
      >
        <h2 className="display-heading mb-5 text-3xl sm:text-4xl">
          PAGE NOT FOUND
        </h2>

        <p className="body-text leading-8 text-[var(--color-muted)]">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>
      </motion.div>

      {/* Navigation */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.12,
            },
          },
        }}
        className="mt-10 flex flex-wrap justify-center gap-4"
      >
        <motion.div variants={reveal}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-[var(--color-text)] bg-[var(--color-text)] px-6 py-3 text-sm font-semibold text-[var(--color-bg)] transition-opacity hover:opacity-80"
          >
            <ArrowLeft size={17} />
            BACK TO HOME
          </Link>
        </motion.div>

        <motion.div variants={reveal}>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 border border-[var(--color-border)] px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--color-surface)]"
          >
            EXPLORE WORKS
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative Element */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="mt-20 flex items-center gap-4"
      >
        <span className="h-px w-12 bg-[var(--color-border)]" />

        <span className="font-mono text-xs tracking-widest text-[var(--color-muted)]">
          LOST IN THE DIGITAL SPACE
        </span>

        <span className="h-px w-12 bg-[var(--color-border)]" />
      </motion.div>
    </main>
  );
}

export default NotFound;
