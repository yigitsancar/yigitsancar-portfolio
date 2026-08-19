import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function CurrentlyBuilding({ page }) {
  return (
    <section className="section current-section">
      <SectionHeading eyebrow={page.sections.current.eyebrow} title={page.currentBuild.title} description={page.currentBuild.summary} />
      <Reveal>
        <div className="current-panel">
          <div>
            <h3>{page.sections.current.implemented}</h3>
            <ul className="check-grid">
              {page.currentBuild.implemented.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3>{page.sections.current.exploring}</h3>
            <ul className="planned-list">
              {page.currentBuild.exploring.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
