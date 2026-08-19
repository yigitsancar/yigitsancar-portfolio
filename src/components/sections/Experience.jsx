import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Experience({ page }) {
  return (
    <section className="section experience-section" id="experience">
      <SectionHeading {...page.sections.experience} />
      <div className="timeline">
        {page.experience.map((item) => (
          <Reveal key={item.company}>
            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="timeline-topline"><span>{item.year}</span><strong>{item.role}</strong></div>
                <h3>{item.company}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
