import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../../components/ui/SectionHeading";
import Button from "../../components/ui/Button";
import { personalInfo } from "../../data/personal";
import { skillCategories } from "../../data/skills";
function AboutPreview() {
  return (
    <section className="page-container section-spacing">
      <SectionHeading
        title="A LITTLE ABOUT ME"
        subtitle="GET TO KNOW ME / 2026"
        className="text-center"
      />

      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        {/* Introduction */}
        <div>
          <p className="mono-text mb-5 text-sm text-[var(--color-muted)]">
            WHO I AM
          </p>

          <h3 className="display-heading mb-6 text-4xl leading-tight sm:text-5xl">
            BUILDING DIGITAL EXPERIENCES THROUGH CODE.
          </h3>

          <p className="body-text mb-8 max-w-xl leading-8 text-[var(--color-muted)]">
            I'm {personalInfo.name}, a {personalInfo.role} based in{" "}
            {personalInfo.location}. {personalInfo.shortDescription}
          </p>

          <Button to="/about" variant="outline">
            MORE ABOUT ME <ArrowUpRight size={16} />
          </Button>
        </div>

        {/* Skills */}
        <div className="border border-[var(--color-border)] p-6 sm:p-8">
          <p className="mono-text mb-8 text-sm text-[var(--color-muted)]">
            TECHNOLOGIES I WORK WITH
          </p>

          <div className="space-y-7">
            {skillCategories.map((category) => (
              <div key={category.id}>
                <h4 className="mono-text mb-3 text-sm text-[var(--color-muted)]">
                  {category.title}
                </h4>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[var(--color-border)] px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
