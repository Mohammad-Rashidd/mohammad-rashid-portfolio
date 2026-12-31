import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";

import SectionHeading from "../components/ui/SectionHeading";
import { personalInfo } from "../data/personal";
import { education } from "../data/education";
import { skillCategories } from "../data/skills";

function About() {
  return (
    <section className="page-container min-h-screen section-spacing">
      {/* Page Heading */}
      <SectionHeading
        title="ABOUT ME"
        subtitle="GET TO KNOW ME / MY BACKGROUND"
        className="text-center"
      />

      {/* Introduction */}
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 font-mono text-sm text-[var(--color-muted)]">
            WHO I AM
          </p>

          <h2 className="display-heading mb-6 text-4xl leading-tight sm:text-5xl">
            BUILDING DIGITAL
            <br />
            EXPERIENCES WITH
            <br />
            PURPOSE.
          </h2>

          <p className="body-text mb-5 leading-8 text-[var(--color-muted)]">
            I'm {personalInfo.name}, a {personalInfo.role} based in{" "}
            {personalInfo.location}.
          </p>

          <p className="body-text mb-5 leading-8 text-[var(--color-muted)]">
            I enjoy building responsive web applications, developing backend
            systems and solving practical problems through technology.
          </p>

          <p className="body-text leading-8 text-[var(--color-muted)]">
            My focus is on writing clean, maintainable code and creating
            applications that deliver a reliable user experience.
          </p>

          <div className="mt-8 flex items-center gap-2 font-mono text-sm text-[var(--color-muted)]">
            <MapPin size={16} />
            {personalInfo.location}
          </div>
        </div>

        {/* Profile Image */}
        <div className="mx-auto w-full max-w-md">
          <div className="overflow-hidden border border-[var(--color-border)]">
            <img
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} - ${personalInfo.role}`}
              className="block aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Technical Skills */}
      <div className="mt-28">
        <SectionHeading
          title="TECHNICAL EXPERTISE"
          subtitle="MY SKILLS / TECHNOLOGIES"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="border border-[var(--color-border)] p-6 sm:p-8"
            >
              <h3 className="mb-6 font-mono text-sm font-semibold tracking-wider">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-28">
        <SectionHeading title="EDUCATION" subtitle="MY ACADEMIC BACKGROUND" />

        <div className="space-y-6">
          {education.map((item) => (
            <div
              key={item.id}
              className="border border-[var(--color-border)] p-6 sm:p-8"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-sm text-[var(--color-muted)]">
                  {item.startYear} — {item.endYear}
                </span>

                <span className="font-mono text-xs text-[var(--color-muted)]">
                  {item.location}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold sm:text-2xl">
                {item.degree}
              </h3>

              <p className="mb-3 text-[var(--color-muted)]">
                {item.institution}
              </p>

              {item.description && (
                <p className="body-text leading-7 text-[var(--color-muted)]">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Resume and Contact */}
      <div className="mt-28 border border-[var(--color-border)] p-8 text-center sm:p-12">
        <p className="mb-4 font-mono text-xs tracking-widest text-[var(--color-muted)]">
          LET'S WORK TOGETHER
        </p>

        <h2 className="display-heading mb-5 text-4xl sm:text-5xl">
          HAVE A PROJECT IN MIND?
        </h2>

        <p className="body-text mx-auto mb-8 max-w-xl leading-7 text-[var(--color-muted)]">
          I'm interested in opportunities where I can contribute, learn and grow
          as a developer.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={personalInfo.resumeUrl}
            download
            className="inline-flex items-center gap-2 border border-[var(--color-text)] bg-[var(--color-text)] px-6 py-3 text-sm font-semibold text-[var(--color-bg)] transition-opacity hover:opacity-80"
          >
            Download Resume
            <ArrowDownToLine size={17} />
          </a>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 border border-[var(--color-border)] px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--color-surface)]"
          >
            Contact Me
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
