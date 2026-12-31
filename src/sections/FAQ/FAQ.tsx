import SectionHeading from "../../components/ui/SectionHeading";
import Accordion from "../../components/ui/Accordion";
import { faqs } from "../../data/faq";

function FAQ() {
  return (
    <section className="page-container section-spacing">
      <SectionHeading
        title="GOT QUESTIONS?"
        subtitle="FREQUENTLY ASKED QUESTIONS"
        className="text-center !mb-6"
      />

      <div className="mx-auto max-w-4xl">
        {faqs.map((item) => (
          <Accordion key={item.id} title={item.question}>
            <p className="body-text max-w-3xl py-4 leading-7 text-[var(--color-muted)]">
              {item.answer}
            </p>
          </Accordion>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
