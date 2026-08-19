import Button from "../ui/Button";

export default function ProjectActions({ project, labels, caseStudyHref }) {
  return (
    <div className="project-actions">
      {caseStudyHref ? <Button href={caseStudyHref}>{labels.caseStudy}</Button> : null}
      <Button href={project.githubUrl} variant="secondary" disabledLabel={labels.githubDisabled}>GitHub</Button>
      <Button href={project.liveUrl} variant="ghost" disabledLabel={labels.liveDisabled}>{labels.liveDemo}</Button>
    </div>
  );
}
