import { TerminalSquare } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Button from "../ui/Button";

export default function Hero({ page }) {
  return (
    <section className="hero section" id="home">
      <div className="hero-copy">
        <div className="status-pill"><span /> {page.site.availability}</div>
        <p className="hero-label">{page.site.specialization}</p>
        <h1>{page.site.name}</h1>
        <h2>{page.site.role}</h2>
        <p className="hero-text">{page.hero.text}</p>
        <div className="hero-actions">
          <Button href="#company-rag" disabledTitle={page.defaultDisabledTitle}>{page.hero.projectsCta}</Button>
          <Button href={page.site.links.github} variant="secondary" disabledTitle={page.defaultDisabledTitle}><FaGithub size={16} /> GitHub</Button>
          <Button href={page.site.links.cv} variant="ghost" disabledTitle={page.defaultDisabledTitle}>{page.hero.cvCta}</Button>
        </div>
      </div>

      <div className="hero-visual" aria-label={page.aria.heroVisual}>
        <div className="terminal-card">
          <div className="terminal-header">
            <div><span /><span /><span /></div>
            <p>system.identity</p>
            <TerminalSquare size={16} />
          </div>
          <div className="terminal-body">
            <p><span className="prompt">$</span> whoami</p>
            <h3>{page.site.name}</h3>
            <p className="muted">{page.hero.terminalRole}</p>
            <div className="terminal-grid">
              {page.hero.terminalAreas.map((area) => <span key={area}>{area}</span>)}
            </div>
            <div className="status-table">
              {page.hero.statusRows.map(([label, value]) => (
                <div key={label}><span>{label}</span><strong>{value}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
