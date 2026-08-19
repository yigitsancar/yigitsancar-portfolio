import {
  BrainCircuit,
  CloudCog,
  Code2,
  Container,
  Database,
  GitBranch,
  Layers3,
  MonitorCog,
  ServerCog,
  Sparkles,
  Wrench,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const iconMap = {
  BrainCircuit,
  CloudCog,
  Code2,
  Container,
  Database,
  GitBranch,
  Layers3,
  MonitorCog,
  ServerCog,
  Sparkles,
  Wrench,
};

function SkillPill({ skill, tone = "default" }) {
  const label = typeof skill === "string" ? skill : skill.name;
  const detail = typeof skill === "string" ? "" : skill.detail;
  const projects = typeof skill === "string" ? [] : skill.projects || [];
  const title = [detail, projects.length ? `Projects: ${projects.join(", ")}` : ""].filter(Boolean).join(" • ");

  return (
    <span className={`skill-pill skill-pill-${tone}`} title={title || label} aria-label={title ? `${label}: ${title}` : label}>
      <span>{label}</span>
      {detail ? <small>{detail}</small> : null}
    </span>
  );
}

export default function Skills({ page }) {
  const skills = page.sections.skills;

  return (
    <section className="section skills-section" id="skills">
      <SectionHeading eyebrow={skills.eyebrow} title={skills.title} description={skills.description} />

      <div className="skills-focus-row" aria-label={skills.primaryLabel}>
        <span>{skills.primaryLabel}</span>
        {page.primaryTechnologies.map((skill) => (
          <SkillPill key={skill.name} skill={skill} tone="primary" />
        ))}
      </div>

      <div className="skills-matrix">
        {page.skillGroups.map((group, index) => {
          const Icon = iconMap[group.icon] || Code2;
          return (
            <Reveal key={group.title} delay={index * 45}>
              <article className="skill-group">
                <div className="skill-group-heading">
                  <span className="skill-group-icon" aria-hidden="true"><Icon size={18} /></span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => <SkillPill key={skill.name || skill} skill={skill} />)}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="skill-support-grid">
        <article className="skill-panel">
          <div className="skill-panel-heading">
            <Wrench size={17} aria-hidden="true" />
            <h3>{skills.secondaryLabel}</h3>
          </div>
          <div className="skill-list compact">
            {page.secondaryTechnologies.map((skill) => <SkillPill key={skill.name} skill={skill} />)}
          </div>
        </article>
        <article className="skill-panel skill-panel-learning">
          <div className="skill-panel-heading">
            <Sparkles size={17} aria-hidden="true" />
            <h3>{skills.learningLabel}</h3>
          </div>
          <div className="skill-list compact">
            {page.learningTechnologies.map((skill) => <SkillPill key={skill.name} skill={skill} tone="learning" />)}
          </div>
        </article>
      </div>

      <div className="project-tech-map" aria-label={skills.projectLabel}>
        <div className="project-tech-map-heading">
          <span>{skills.projectLabel}</span>
          <p>{skills.usageLabel}</p>
        </div>
        <div className="project-tech-list">
          {page.projectTechnologyMap.map((project) => (
            <article key={project.name} className="project-tech-item">
              <div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="project-tech-tags">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
