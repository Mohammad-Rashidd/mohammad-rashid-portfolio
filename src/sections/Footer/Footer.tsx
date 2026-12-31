import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { navigationLinks } from "../../data/navigation";
import { socialLinks } from "../../data/socialLinks";
import { personalInfo } from "../../data/personal";

// Calculate the year outside the component to avoid React purity warnings.
const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const columnVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="page-container py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.15,
              },
            },
          }}
          className="grid gap-12 md:grid-cols-3"
        >
          {/* Brand */}
          <motion.div variants={columnVariants}>
            <h2 className="display-heading text-4xl">
              LET'S BUILD
              <br />
              SOMETHING GREAT.
            </h2>

            <p className="body-text mt-4 max-w-xs text-sm leading-7 text-[var(--color-muted)]">
              {personalInfo.shortDescription}
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={columnVariants}>
            <h3 className="mono-text mb-6 text-sm text-[var(--color-muted)]">
              NAVIGATION
            </h3>

            <div className="flex flex-col items-start gap-4">
              {navigationLinks.map((link, index) => (
                <motion.a
                  key={link.path}
                  href={link.path}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className="text-sm transition-colors hover:text-[var(--color-muted)]"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={columnVariants}>
            <h3 className="mono-text mb-6 text-sm text-[var(--color-muted)]">
              FIND ME ONLINE
            </h3>

            <div className="flex flex-col items-start gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className="group flex items-center gap-2 text-sm transition-colors hover:text-[var(--color-muted)]"
                >
                  {social.name}

                  <motion.span
                    animate={{ x: 0, y: 0 }}
                    whileHover={
                      shouldReduceMotion ? undefined : { x: 3, y: -3 }
                    }
                    className="flex"
                  >
                    <ArrowUpRight size={14} />
                  </motion.span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row"
        >
          <p>
            © {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>

          <p className="mono-text">DESIGNED & BUILT WITH CARE</p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
