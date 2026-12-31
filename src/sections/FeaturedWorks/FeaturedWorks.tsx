import { ArrowRight } from "lucide-react";

import SectionHeading from "../../components/ui/SectionHeading";
import ProjectCard from "../../components/ui/ProjectCard";
import Button from "../../components/ui/Button";

import { featuredProjects } from "../../data/projects";

function FeaturedWorks() {
  return (
    <section id="featured-works" className="page-container section-spacing">
      {/* Section Heading */}
      <SectionHeading
        title="FEATURED WORKS"
        subtitle="SELECTED PROJECTS / 2026"
        className="text-center"
      />

      {/* Project Grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* All Works Button */}
      <div className="mt-14 flex justify-center">
        <Button to="/works">
          VIEW ALL WORKS
          <ArrowRight size={16} />
        </Button>
      </div>
    </section>
  );
}

export default FeaturedWorks;
