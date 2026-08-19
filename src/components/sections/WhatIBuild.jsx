import { BrainCircuit, CloudCog, ServerCog } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const icons = { BrainCircuit, CloudCog, ServerCog };

export default function WhatIBuild({ page }) {
  return (
    <section className="section what-i-build" id="build">
      <SectionHeading {...page.sections.whatIBuild} />
      <div className="build-grid">
        {page.buildCards.map((card, index) => {
          const Icon = icons[card.icon];
          return (
            <Reveal key={card.title} delay={index * 80}>
              <article className="build-card">
                <Icon size={24} aria-hidden="true" />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="mini-tags">
                  {card.concepts.map((concept) => <span key={concept}>{concept}</span>)}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
