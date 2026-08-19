import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import FeaturedProject from "../projects/FeaturedProject";
import ProjectCard from "../projects/ProjectCard";
import SecureBankShowcase from "../projects/SecureBankShowcase";

export default function Projects({ page }) {
  const featuredProject = page.projects.find((project) => project.featured);
  const secondaryProjects = page.projects.filter((project) => !project.featured);

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading {...page.sections.projects} />
      <Reveal>
        <FeaturedProject project={featuredProject} page={page} />
      </Reveal>
      <div className="secondary-project-grid">
        {secondaryProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 90}>
            <ProjectCard project={project} labels={page.projectActions} variant={index === 0 ? "bank" : "infra"} />
          </Reveal>
        ))}
      </div>
      <Reveal>
        <SecureBankShowcase page={page} />
      </Reveal>
    </section>
  );
}
