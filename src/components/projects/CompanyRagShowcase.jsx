export default function CompanyRagShowcase({ page }) {
  return (
    <section className="company-rag-showcase" aria-labelledby="company-rag-showcase-title">
      <div className="showcase-intro">
        <div>
          <p className="eyebrow">{page.showcase.eyebrow}</p>
          <h4 id="company-rag-showcase-title">{page.showcase.title}</h4>
        </div>
        <p>{page.showcase.description}</p>
      </div>

      <div className="showcase-metrics" aria-label={page.aria.projectSummary}>
        {page.showcase.metrics.map((metric) => (
          <div className="showcase-metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="showcase-screen-grid">
        {page.showcase.screens.map(([title, image, description], index) => (
          <article className={`showcase-screen ${index === 1 ? "showcase-screen-wide" : ""}`} key={title}>
            <div className="showcase-screen-image">
              <img src={image} alt={`${title} - Company RAG`} loading="lazy" />
            </div>
            <div className="showcase-screen-copy">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h5>{title}</h5>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
