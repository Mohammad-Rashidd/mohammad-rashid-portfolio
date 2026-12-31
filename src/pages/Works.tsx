import SectionHeading from "../components/ui/SectionHeading";
import ProjectCard from "../components/ui/ProjectCard";
import { allProjects } from "../data/projects";

function Works() {
  return (
    <section className="page-container min-h-screen section-spacing">
      <SectionHeading
        title="ALL WORKS"
        subtitle="MY PROJECTS / SELECTED CREATIONS"
        className="text-center"
      />

      <div className="mb-12 max-w-2xl">
        <p className="body-text leading-8 text-[var(--color-muted)]">
          A collection of projects I've built using modern web technologies,
          focusing on functionality, performance and user experience.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {allProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {allProjects.length === 0 && (
        <p className="body-text py-20 text-center text-[var(--color-muted)]">
          Projects will be added here soon.
        </p>
      )}
    </section>
  );
}

export default Works;
