import { motion, useReducedMotion } from "motion/react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

import SectionHeading from "../components/ui/SectionHeading";
import { personalInfo } from "../data/personal";

function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const contactDetails = [
    {
      id: 1,
      title: "EMAIL",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
    {
      id: 2,
      title: "PHONE",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone?.replace(/[^\d+]/g, "")}`,
      icon: Phone,
    },
  ];

  const reveal = {
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, ease: "easeOut" as const },
  };

  return (
    <section className="page-container min-h-screen section-spacing">
      {/* Contact Heading */}
      <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
        <motion.div {...reveal}>
          <SectionHeading title="CONTACT" className="text-center" />
        </motion.div>

        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-12 max-w-3xl"
        >
          <h2 className="display-heading mb-6 text-2xl sm:text-3xl">
            LET'S BUILD SOMETHING TOGETHER!
          </h2>

          <p className="body-text leading-8 text-[var(--color-muted)]">
            Interested in working together or discussing an opportunity? I'd
            love to hear from you. Feel free to reach out and let's connect.
          </p>

          <p className="body-text mt-8 font-mono text-sm leading-7 text-[var(--color-muted)]">
            Currently open to junior MERN Stack Developer opportunities.
          </p>
        </motion.div>
      </div>

      {/* Contact Information */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.15,
            },
          },
        }}
        className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2"
      >
        {contactDetails.map((item) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={item.id}
              href={item.href}
              variants={{
                hidden: shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: "easeOut" },
                },
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25 }}
              className="group block min-w-0 border border-[var(--color-border)] p-6 transition-colors duration-300 hover:bg-[var(--color-surface)] sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[var(--color-border)] pb-5">
                <h3 className="display-heading text-xl sm:text-2xl">
                  {item.title}
                </h3>

                <Icon
                  size={25}
                  strokeWidth={1.8}
                  className="text-[var(--color-text)]"
                />
              </div>

              <div className="flex min-w-0 items-center justify-between gap-3">
                <span className="body-text min-w-0 break-all text-sm text-[var(--color-muted)] sm:text-base">
                  {item.value}
                </span>

                <ArrowUpRight
                  size={19}
                  className="shrink-0 opacity-60 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </motion.a>
          );
        })}
      </motion.div>

      {/* Closing Message */}
      <motion.div {...reveal} className="mt-24 text-center">
        <p className="font-mono text-xs tracking-widest text-[var(--color-muted)]">
          THANK YOU FOR VISITING MY PORTFOLIO
        </p>
      </motion.div>
    </section>
  );
}

export default Contact;
