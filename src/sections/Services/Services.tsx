import SectionHeading from "../../components/ui/SectionHeading";
import Accordion from "../../components/ui/Accordion";
import { services } from "../../data/services";

function Services() {
  return (
    <section className="page-container section-spacing">
      <SectionHeading
        title="WHAT I DO"
        subtitle="SERVICES / EXPERTISE"
        className="text-center !mb-6"
      />

      <div className="grid grid-cols-1 gap-4">
        {services.map((service) => (
          <Accordion key={service.id} title={service.title}>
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
        ))}
      </div>
    </section>
  );
}

export default Services;
