import { ShieldCheck } from "lucide-react";
import ProjectActions from "./ProjectActions";

export default function SecureBankShowcase({ page }) {
  const showcase = page.secureBankShowcase;
  const secureBank = page.projects.find((project) => project.slug === "securebank");

  return (
    <RevealSecureBank>
      <section className="securebank-showcase" id="securebank-details" aria-labelledby="securebank-showcase-title">
        <div className="securebank-hero-panel">
          <div className="securebank-copy">
            <p className="eyebrow">{showcase.eyebrow}</p>
            <h3 id="securebank-showcase-title">{showcase.title}</h3>
            <p>{showcase.description}</p>
            <div className="securebank-repo-line">
              <ShieldCheck size={17} aria-hidden="true" />
              <span>{showcase.repoLabel}</span>
              <a href={showcase.repoUrl} target="_blank" rel="noreferrer">securebank-devops-platform</a>
            </div>
            {secureBank ? <ProjectActions project={secureBank} labels={page.projectActions} /> : null}
          </div>
          <div className="securebank-visual" aria-hidden="true">
            <div className="securebank-window">
              <div className="preview-topbar"><span /><span /><span /><strong>securebank.api</strong></div>
              <img src="/projects/securebank/hero.png" alt="" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="securebank-stat-grid">
          {showcase.stats.map((stat) => (
            <div className="securebank-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="securebank-flow-panel">
          <h4>{showcase.flowTitle}</h4>
          <div className="securebank-flow">
            {showcase.flow.map((step, index) => (
              <div className="securebank-flow-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="securebank-detail-grid">
          {showcase.cards.map((card) => (
            <article className="securebank-detail-card" key={card.title}>
              <h4>{card.title}</h4>
              <p>{card.text}</p>
              <div className="mini-tags">
                {card.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </RevealSecureBank>
  );
}

function RevealSecureBank({ children }) {
  return children;
}
