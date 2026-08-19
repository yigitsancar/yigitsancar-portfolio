import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function About({ page }) {
  return (
    <section className="section about-section" id="about">
      <Reveal>
        <div className="about-layout">
          <SectionHeading eyebrow={page.sections.about.eyebrow} title={page.sections.about.title} />
          <div className="about-copy">
            {page.sections.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="about-principles">
              {page.sections.about.principles.map((principle) => <span key={principle}>{principle}</span>)}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
