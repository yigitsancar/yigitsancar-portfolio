import { ArrowRight } from "lucide-react";
import ProjectActions from "./ProjectActions";

export default function ProjectCard({ project, labels, variant = "standard" }) {
  return (
    <article className={`project-card project-card-${variant}`}>
      <div className="project-card-header">
        <div>
          <span className="project-status">{project.status}</span>
          <h3>{project.title}</h3>
        </div>
        <ArrowRight size={18} aria-hidden="true" />
      </div>
      <p className="project-subtitle">{project.subtitle}</p>
      <p>{project.description}</p>

      {project.image ? (
        <div className="small-preview-shell">
          <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
        </div>
      ) : (
        <div className="infra-preview" aria-hidden="true">
          <div>deployment.yaml</div>
          <span>replicas: 3</span>
          <span>service: cluster-ip</span>
          <span>database: postgres</span>
        </div>
      )}

      <div className="tag-row">
        {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
      </div>
      <ProjectActions project={project} labels={labels} />
    </article>
  );
}
