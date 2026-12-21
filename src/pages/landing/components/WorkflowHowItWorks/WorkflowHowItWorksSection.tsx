import {
  runLifecycleSteps,
  workflowNodes,
} from "../../../../data/landing/workflowDiagramData";
import {
  ModelSparkleIcon,
  RetryLoopIcon,
  WorkflowBadgeIcon,
  WorkflowCategoryIcon,
} from "../../../../icons/workflow/WorkflowDiagramIcons";
import type { WorkflowNodeCardProps } from "../../../../types/workflow";
import { useWorkflowHighlight } from "../../hooks/useWorkflowHighlight";
import "./WorkflowHowItWorksSection.css";

function WorkflowNodeCard({
  node,
  isHighlighted,
  onFocusNode,
  onBlurNode,
}: WorkflowNodeCardProps) {
  return (
    <article
      className={isHighlighted ? "workflow-node-card workflow-node-card-active" : "workflow-node-card"}
      onMouseEnter={() => onFocusNode(node.id)}
      onMouseLeave={onBlurNode}
    >
      {node.hasLeftPort ? <span className="workflow-port workflow-port-left" aria-hidden="true" /> : null}
      {node.hasRightPort ? <span className="workflow-port workflow-port-right" aria-hidden="true" /> : null}
      {node.hasBottomPort ? <span className="workflow-port workflow-port-bottom" aria-hidden="true" /> : null}

      <div className="workflow-node-topbar">
        <span className="workflow-node-category">
          <WorkflowCategoryIcon tone={node.tone} />
          <span>{node.category}</span>
        </span>
        <span className="workflow-node-dots" aria-hidden="true">
          ···
        </span>
      </div>

      <div className="workflow-node-header">
        <div className="workflow-node-icon-box">
          <WorkflowBadgeIcon nodeId={node.id} />
        </div>
        <div className="workflow-node-titles">
          <h3 className="workflow-node-title">{node.title}</h3>
          <p className="workflow-node-subtitle">{node.subtitle}</p>
        </div>
      </div>

      <div className="workflow-node-rows">
        {node.rows.map((row) => (
          <div key={row.label} className="workflow-node-row">
            <span className="workflow-row-label">{row.label}</span>
            <span className="workflow-row-value">
              {row.showModelMark ? <ModelSparkleIcon /> : null}
              <span>{row.value}</span>
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

export function WorkflowHowItWorksSection() {
  const { focusedNodeId, focusNode, clearFocus } = useWorkflowHighlight();

  return (
    <section className="workflow-how-section" id="workflows">
      <div className="workflow-how-container">
        <div className="workflow-how-intro">
          <p className="workflow-how-eyebrow">HOW EVERY RUN WORKS</p>
          <h2 className="workflow-how-heading">
            Every run starts, stops and
            <br />
            finishes the same way
          </h2>
          <p className="workflow-how-subtitle">
            Every workflow states what starts it, who approves it and when it stops. If something is missing, Kipps says
            so.
          </p>
        </div>

        <div className="workflow-diagram-shell">
          <div className="workflow-diagram-grid">
            {workflowNodes.map((node, index) => (
              <div key={node.id} className={`workflow-slot workflow-slot-node-${index + 1}`}>
                <WorkflowNodeCard
                  node={node}
                  isHighlighted={focusedNodeId === node.id}
                  onFocusNode={focusNode}
                  onBlurNode={clearFocus}
                />
              </div>
            ))}

            <div className="workflow-connector workflow-connector-1" aria-hidden="true">
              <span className="workflow-connector-line" />
            </div>

            <div className="workflow-connector workflow-connector-2" aria-hidden="true">
              <span className="workflow-connector-line workflow-connector-line-glow" />
            </div>

            <div className="workflow-connector workflow-connector-3" aria-hidden="true">
              <span className="workflow-connector-line" />
            </div>

            <div className="workflow-connector workflow-connector-4" aria-hidden="true">
              <span className="workflow-connector-line" />
              <span className="workflow-branch-pill">Yes</span>
            </div>

            <div className="workflow-retry-arm-left" aria-hidden="true" />
            <div className="workflow-retry-bridge" aria-hidden="true">
              <span className="workflow-retry-pill">
                <RetryLoopIcon />
                <span>Else: retry, up to 3 times</span>
              </span>
            </div>
            <div className="workflow-retry-arm-right" aria-hidden="true" />
          </div>
        </div>

        <div className="run-steps-grid">
          {runLifecycleSteps.map((step) => {
            const isHighlighted = focusedNodeId === step.linkedNodeId;
            return (
              <div
                key={step.numberLabel}
                className={isHighlighted ? "run-step-item run-step-item-active" : "run-step-item"}
                onMouseEnter={() => focusNode(step.linkedNodeId)}
                onMouseLeave={clearFocus}
              >
                <span className="run-step-number">{step.numberLabel}</span>
                <h3 className="run-step-title">{step.title}</h3>
                <p className="run-step-description">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
