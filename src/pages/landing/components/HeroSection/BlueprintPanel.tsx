import type { BlueprintPanelProps } from "../../../../types/landing";

export function BlueprintPanel({ blueprint, onClose }: BlueprintPanelProps) {
  return (
    <div className="blueprint-panel" role="region" aria-label={blueprint.title}>
      <div className="blueprint-header">
        <div className="blueprint-title">
          <span className="kipps-dot" aria-hidden="true" />
          <span>{blueprint.title}</span>
        </div>
        <button type="button" className="blueprint-close" onClick={onClose}>
          Close
        </button>
      </div>

      <p className="blueprint-summary">{blueprint.summary}</p>
      <pre className="blueprint-code">{blueprint.agentFilePreview.join("\n")}</pre>

      <ol className="blueprint-steps">
        {blueprint.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
