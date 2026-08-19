import { CheckCircle2 } from "lucide-react";
import ArchitectureDiagram from "./ArchitectureDiagram";
import CompanyRagShowcase from "./CompanyRagShowcase";
import ProjectActions from "./ProjectActions";

export default function FeaturedProject({ project, page }) {
  return (
    <article className="featured-project-card" id="company-rag">
      <div className="featured-copy">
        <div className="project-kicker">
          <span>{project.status}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.longDescription}</p>

        <div className="tag-row">
          {project.tags.map((tag) => <span className="tag tag-accent" key={tag}>{tag}</span>)}
        </div>

        <ul className="highlight-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}><CheckCircle2 size={17} aria-hidden="true" /> {highlight}</li>
          ))}
        </ul>
        <ProjectActions project={project} labels={page.projectActions} caseStudyHref="#company-rag-architecture" />
      </div>

      <div className="project-preview-shell">
        <div className="preview-topbar"><span /><span /><span /><strong>company-rag.app</strong></div>
        <img src={project.image} alt={`${project.title} dashboard screenshot`} loading="lazy" />
      </div>

      <div className="architecture-wrap" id="company-rag-architecture">
        <ArchitectureDiagram page={page} />
      </div>

      <div className="showcase-wrap">
        <CompanyRagShowcase page={page} />
      </div>
    </article>
  );
}
