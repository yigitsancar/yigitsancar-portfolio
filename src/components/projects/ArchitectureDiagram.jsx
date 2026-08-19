function Node({ children, tone = "default" }) {
  return <div className={`arch-node arch-node-${tone}`}>{children}</div>;
}

export default function ArchitectureDiagram({ page }) {
  const { architecture } = page;

  return (
    <div className="architecture-diagram" aria-label={page.aria.architecture}>
      <div className="arch-panel arch-runtime">
        <div className="arch-panel-header">
          <span>{architecture.runtimeTitle}</span>
          <small>{architecture.runtimeDescription}</small>
        </div>
        <div className="runtime-flow">
          <Node tone="user">{architecture.user}</Node>
          <span className="flow-arrow">↓</span>
          <Node>{architecture.frontend}</Node>
          <span className="flow-arrow">↓</span>
          <Node>{architecture.reverseProxy}</Node>
          <span className="flow-arrow">↓</span>
          <Node tone="primary">{architecture.backend}</Node>
          <div className="branch-grid">
            <Node tone="data">PostgreSQL + pgvector</Node>
            <Node tone="ai">OpenAI API</Node>
          </div>
        </div>
      </div>

      <div className="arch-panel">
        <div className="arch-panel-header">
          <span>{architecture.ragTitle}</span>
          <small>{architecture.ragDescription}</small>
        </div>
        <div className="horizontal-flow">
          {architecture.ragFlow.map((item, index) => (
            <div className="flow-step" key={item}>
              <Node tone={index === 3 ? "data" : index === 5 ? "ai" : "default"}>{item}</Node>
              {index < architecture.ragFlow.length - 1 ? <span className="flow-line" aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="arch-panel">
        <div className="arch-panel-header">
          <span>{architecture.deploymentTitle}</span>
          <small>{architecture.deploymentDescription}</small>
        </div>
        <div className="pipeline-flow">
          {architecture.pipeline.map((item, index) => (
            <div className="pipeline-item" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
