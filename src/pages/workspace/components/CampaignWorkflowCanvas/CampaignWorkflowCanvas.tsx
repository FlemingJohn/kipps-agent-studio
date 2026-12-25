import { useState } from "react";
import {
  campaignAgentSelectOptions,
  campaignDelayOptions,
  campaignDialFormatOptions,
  campaignHttpMethodOptions,
  campaignNodePalette,
  campaignOperatorOptions,
  campaignPhoneNumberOptions,
  campaignTemplateOptions,
  campaignTemplates,
} from "../../../../data/workspace/campaignsData";
import {
  CampaignNodeIcon,
  CheckCircleIcon,
  TrashIcon,
} from "../../../../icons/workspace/CampaignIcons";
import {
  AlertTriangleIcon,
  HandToolIcon,
  PointerToolIcon,
  RedoIcon,
  UndoIcon,
} from "../../../../icons/workspace/WorkflowEditorIcons";
import type { CampaignWorkflowNode } from "../../../../types/campaigns";
import { useCampaignWorkflow } from "./useCampaignWorkflow";
import "./CampaignWorkflowCanvas.css";

interface CampaignWorkflowCanvasProps {
  initialNodes: CampaignWorkflowNode[];
  onSaveNodes: (nodes: CampaignWorkflowNode[]) => void;
}

const laneOrder: Array<{
  id: CampaignWorkflowNode["lane"];
  label: string;
  description: string;
}> = [
  {
    id: "inbound",
    label: "Inbound & Routing",
    description: "Webhook triggers and status branching",
  },
  {
    id: "voice",
    label: "Voice Follow-up",
    description: "Guided calls, retries, and unreachable alerts",
  },
  {
    id: "whatsapp",
    label: "WhatsApp & Escalation",
    description: "Meta templates and manager alerts",
  },
  {
    id: "guardrail",
    label: "Post-call & Audit Guardrails",
    description: "Conversation-end hooks and CRM syncs",
  },
];

export function CampaignWorkflowCanvas({
  initialNodes,
  onSaveNodes,
}: CampaignWorkflowCanvasProps) {
  const [templateCategory, setTemplateCategory] = useState<
    "All" | "Service" | "Sales" | "Education"
  >("All");
  const wf = useCampaignWorkflow(initialNodes, onSaveNodes);

  const visibleTemplates = campaignTemplates.filter(
    (tpl) => templateCategory === "All" || tpl.category === templateCategory,
  );

  return (
    <div className="cwf-shell">
      <div className="cwf-toolbar">
        <div className="cwf-toolbar-left">
          <button
            type="button"
            className="cwf-icon-btn"
            onClick={() => wf.setIsPaletteCollapsed((current) => !current)}
          >
            {wf.isPaletteCollapsed ? "Show nodes" : "Hide nodes"}
          </button>

          <div className="cwf-tool-group">
            <button
              type="button"
              className="cwf-icon-btn"
              disabled={!wf.canUndo}
              title="Undo"
              onClick={wf.undo}
            >
              <UndoIcon />
            </button>
            <button
              type="button"
              className="cwf-icon-btn"
              disabled={!wf.canRedo}
              title="Redo"
              onClick={wf.redo}
            >
              <RedoIcon />
            </button>
          </div>

          <div className="cwf-tool-group">
            <button
              type="button"
              className={
                wf.activeTool === "select"
                  ? "cwf-icon-btn cwf-icon-btn-active"
                  : "cwf-icon-btn"
              }
              title="Select node"
              onClick={() => wf.setActiveTool("select")}
            >
              <PointerToolIcon />
            </button>
            <button
              type="button"
              className={
                wf.activeTool === "pan"
                  ? "cwf-icon-btn cwf-icon-btn-active"
                  : "cwf-icon-btn"
              }
              title="Pan canvas"
              onClick={() => wf.setActiveTool("pan")}
            >
              <HandToolIcon />
            </button>
          </div>
        </div>

        <div className="cwf-toolbar-right">
          <button
            type="button"
            className="button-glass cwf-action-btn"
            onClick={() => wf.setShowTemplates(true)}
          >
            Templates
          </button>

          <div className="cwf-checklist-wrap">
            <button
              type="button"
              className={
                wf.warningCount > 0
                  ? "cwf-checklist-btn cwf-checklist-warn"
                  : "cwf-checklist-btn cwf-checklist-ready"
              }
              onClick={() => wf.setShowChecklist((current) => !current)}
            >
              {wf.warningCount > 0 ? <AlertTriangleIcon /> : <CheckCircleIcon />}
              <span>
                {wf.warningCount > 0
                  ? `Checklist · ${wf.warningCount} warning`
                  : "Checklist · Ready"}
              </span>
            </button>

            {wf.showChecklist ? (
              <div className="cwf-checklist-popover">
                <div className="cwf-checklist-header">
                  <span>Pre-run checklist</span>
                  <button
                    type="button"
                    className="blueprint-close"
                    onClick={() => wf.setShowChecklist(false)}
                  >
                    Close
                  </button>
                </div>
                <div className="cwf-checklist-list">
                  {wf.checklistItems.map((item) => (
                    <div key={item.id} className="cwf-checklist-row">
                      <span
                        className={
                          item.status === "pass"
                            ? "cwf-check-dot cwf-check-pass"
                            : "cwf-check-dot cwf-check-warn"
                        }
                      />
                      <div>
                        <div className="cwf-check-title">{item.label}</div>
                        <div className="cwf-check-detail">{item.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <span
            className={
              wf.hasUnsavedChanges
                ? "cwf-save-state cwf-save-unsaved"
                : "cwf-save-state"
            }
          >
            {wf.justSaved
              ? "Saved"
              : wf.hasUnsavedChanges
                ? "Unsaved changes"
                : "Up to date"}
          </span>

          <button
            type="button"
            className="button-solid-white cwf-action-btn"
            onClick={wf.saveWorkflow}
          >
            Save workflow
          </button>
        </div>
      </div>

      <div className="cwf-body">
        {!wf.isPaletteCollapsed ? (
          <aside className="cwf-palette" aria-label="Workflow node palette">
            <div className="cwf-palette-header">
              <span className="cwf-palette-title">Nodes</span>
              <span className="cwf-palette-count">13 types</span>
            </div>

            <div className="cwf-palette-groups">
              {campaignNodePalette.map((group) => {
                const isExpanded = wf.expandedGroup === group.id;
                return (
                  <div key={group.id} className="cwf-palette-group">
                    <button
                      type="button"
                      className="cwf-group-toggle"
                      onClick={() =>
                        wf.setExpandedGroup(isExpanded ? null : group.id)
                      }
                    >
                      <span className={`cwf-group-label cwf-label-${group.id}`}>
                        {group.label}
                      </span>
                      <span className="cwf-group-meta">
                        {group.items.length} {isExpanded ? "▾" : "▸"}
                      </span>
                    </button>

                    {isExpanded ? (
                      <div className="cwf-group-items">
                        {group.items.map((item) => (
                          <button
                            key={item.kind}
                            type="button"
                            className="cwf-palette-card"
                            onClick={() => wf.addNodeFromPalette(item)}
                          >
                            <span
                              className={`cwf-palette-icon cwf-icon-${item.group}`}
                            >
                              <CampaignNodeIcon kind={item.kind} size={14} />
                            </span>
                            <div className="cwf-palette-copy">
                              <span className="cwf-palette-name">
                                {item.title}
                              </span>
                              <span className="cwf-palette-desc">
                                {item.description}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <p className="cwf-palette-tip">
              Click any node to add it directly to the canvas and configure it in the inspector.
            </p>
          </aside>
        ) : null}

        <div
          ref={wf.viewportRef}
          className={
            wf.activeTool === "pan"
              ? "cwf-viewport cwf-viewport-pan"
              : "cwf-viewport"
          }
          onMouseDown={wf.handleMouseDown}
          onMouseMove={wf.handleMouseMove}
          onMouseUp={wf.handleMouseUp}
          onMouseLeave={wf.handleMouseUp}
        >
          <div className={`cwf-stage cwf-zoom-${wf.zoomPercent}`}>
            {laneOrder.map((lane) => {
              const laneNodes = wf.nodes.filter((node) => node.lane === lane.id);
              if (laneNodes.length === 0) {
                return null;
              }
              return (
                <section key={lane.id} className="cwf-lane">
                  <div className="cwf-lane-header">
                    <span className="cwf-lane-title">{lane.label}</span>
                    <span className="cwf-lane-desc">{lane.description}</span>
                  </div>

                  <div className="cwf-lane-row">
                    {laneNodes.map((node, index) => {
                      const isSelected = wf.selectedNodeId === node.id;
                      const hasNext = index < laneNodes.length - 1;
                      return (
                        <div key={node.id} className="cwf-node-step">
                          <div
                            role="button"
                            tabIndex={0}
                            className={
                              isSelected
                                ? "cwf-node-card cwf-node-card-selected"
                                : "cwf-node-card"
                            }
                            onClick={() => wf.setSelectedNodeId(node.id)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                wf.setSelectedNodeId(node.id);
                              }
                            }}
                          >
                            <div className={`cwf-node-head cwf-head-${node.group}`}>
                              <span className="cwf-node-head-left">
                                <CampaignNodeIcon kind={node.kind} size={13} />
                                <span>{node.title}</span>
                              </span>
                              <button
                                type="button"
                                className="cwf-node-delete"
                                aria-label={`Delete ${node.title}`}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  wf.removeNode(node.id);
                                }}
                              >
                                <TrashIcon />
                              </button>
                            </div>

                            <div className="cwf-node-body">
                              <span className="cwf-node-subtitle">
                                {node.subtitle}
                              </span>

                              {node.config.httpMethod ? (
                                <div className="cwf-node-kv">
                                  <span>Method</span>
                                  <code>{node.config.httpMethod}</code>
                                </div>
                              ) : null}

                              {node.config.delay ? (
                                <div className="cwf-node-kv">
                                  <span>Delay</span>
                                  <span>{node.config.delay}</span>
                                </div>
                              ) : null}

                              <div className="cwf-ports-list">
                                {node.ports.map((port) => (
                                  <span
                                    key={port.id}
                                    className={`cwf-port-chip cwf-port-${port.tone}`}
                                  >
                                    {port.label}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {hasNext ? (
                            <div className="cwf-connector" aria-hidden="true" />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {wf.selectedNode ? (
          <aside className="cwf-inspector" aria-label="Node configuration">
            <div className="cwf-inspector-header">
              <div>
                <h3 className="cwf-inspector-title">Configure node</h3>
                <span className={`cwf-inspector-type cwf-label-${wf.selectedNode.group}`}>
                  {wf.selectedNode.kind}
                </span>
              </div>
              <button
                type="button"
                className="blueprint-close"
                onClick={() => wf.setSelectedNodeId(null)}
              >
                Close
              </button>
            </div>

            <div className="cwf-inspector-form">
              <label className="cwf-field">
                <span>Node name</span>
                <input
                  type="text"
                  value={wf.selectedNode.title}
                  onChange={(event) => wf.renameSelectedNode(event.target.value)}
                />
              </label>

              {wf.selectedNode.kind === "router" ? (
                <>
                  <p className="cwf-inspector-note">
                    Compares one contact field against a value and routes TRUE or FALSE.
                  </p>
                  <label className="cwf-field">
                    <span>Contact field</span>
                    <input
                      type="text"
                      value={wf.selectedNode.config.contactField ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          contactField: event.target.value,
                        })
                      }
                    />
                  </label>
                  <label className="cwf-field">
                    <span>Operator</span>
                    <select
                      value={wf.selectedNode.config.operator ?? "equals"}
                      onChange={(event) =>
                        wf.updateSelectedConfig({ operator: event.target.value })
                      }
                    >
                      {campaignOperatorOptions.map((op) => (
                        <option key={op} value={op}>
                          {op}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field">
                    <span>Value</span>
                    <input
                      type="text"
                      value={wf.selectedNode.config.matchValue ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          matchValue: event.target.value,
                        })
                      }
                    />
                  </label>
                </>
              ) : null}

              {wf.selectedNode.kind === "phone-call" ? (
                <>
                  <label className="cwf-field">
                    <span>Select agent</span>
                    <select
                      value={wf.selectedNode.config.agent ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({ agent: event.target.value })
                      }
                    >
                      {campaignAgentSelectOptions.map((agent) => (
                        <option key={agent} value={agent}>
                          {agent}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field">
                    <span>Select number</span>
                    <select
                      value={wf.selectedNode.config.phoneNumber ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          phoneNumber: event.target.value,
                        })
                      }
                    >
                      {campaignPhoneNumberOptions.map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field">
                    <span>Number format to dial</span>
                    <select
                      value={wf.selectedNode.config.dialFormat ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          dialFormat: event.target.value,
                        })
                      }
                    >
                      {campaignDialFormatOptions.map((fmt) => (
                        <option key={fmt} value={fmt}>
                          {fmt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field cwf-field-highlight">
                    <span>Delay before dialing</span>
                    <select
                      value={wf.selectedNode.config.delay ?? "None"}
                      onChange={(event) =>
                        wf.updateSelectedConfig({ delay: event.target.value })
                      }
                    >
                      {campaignDelayOptions.map((delay) => (
                        <option key={delay} value={delay}>
                          {delay}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              ) : null}

              {wf.selectedNode.kind === "whatsapp-template" ||
              wf.selectedNode.kind === "whatsapp-notification" ? (
                <>
                  <label className="cwf-field">
                    <span>Approved template</span>
                    <select
                      value={wf.selectedNode.config.templateName ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          templateName: event.target.value,
                        })
                      }
                    >
                      {campaignTemplateOptions.map((tpl) => (
                        <option key={tpl} value={tpl}>
                          {tpl}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field">
                    <span>Sender number</span>
                    <select
                      value={wf.selectedNode.config.phoneNumber ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          phoneNumber: event.target.value,
                        })
                      }
                    >
                      {campaignPhoneNumberOptions.map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field">
                    <span>Delay</span>
                    <select
                      value={wf.selectedNode.config.delay ?? "None"}
                      onChange={(event) =>
                        wf.updateSelectedConfig({ delay: event.target.value })
                      }
                    >
                      {campaignDelayOptions.map((delay) => (
                        <option key={delay} value={delay}>
                          {delay}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              ) : null}

              {wf.selectedNode.kind === "api-webhook" ||
              wf.selectedNode.kind === "writeback-crm" ? (
                <>
                  <label className="cwf-field">
                    <span>HTTP method</span>
                    <select
                      value={wf.selectedNode.config.httpMethod ?? "POST"}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          httpMethod: event.target.value,
                        })
                      }
                    >
                      {campaignHttpMethodOptions.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cwf-field">
                    <span>Endpoint URL</span>
                    <input
                      type="text"
                      value={wf.selectedNode.config.endpointUrl ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          endpointUrl: event.target.value,
                        })
                      }
                    />
                  </label>
                </>
              ) : null}

              {wf.selectedNode.kind === "lead-qualification" ? (
                <label className="cwf-field">
                  <span>Qualification prompt</span>
                  <textarea
                    rows={4}
                    value={wf.selectedNode.config.qualificationPrompt ?? ""}
                    onChange={(event) =>
                      wf.updateSelectedConfig({
                        qualificationPrompt: event.target.value,
                      })
                    }
                  />
                </label>
              ) : null}

              {wf.selectedNode.kind === "update-variable" ? (
                <>
                  <label className="cwf-field">
                    <span>Variable name</span>
                    <input
                      type="text"
                      value={wf.selectedNode.config.variableName ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          variableName: event.target.value,
                        })
                      }
                    />
                  </label>
                  <label className="cwf-field">
                    <span>Assigned value</span>
                    <input
                      type="text"
                      value={wf.selectedNode.config.variableValue ?? ""}
                      onChange={(event) =>
                        wf.updateSelectedConfig({
                          variableValue: event.target.value,
                        })
                      }
                    />
                  </label>
                </>
              ) : null}

              {wf.selectedNode.kind === "google-sheet-trigger" ||
              wf.selectedNode.kind === "writeback-sheet" ? (
                <label className="cwf-field">
                  <span>Google Sheet name</span>
                  <input
                    type="text"
                    value={wf.selectedNode.config.sheetName ?? ""}
                    onChange={(event) =>
                      wf.updateSelectedConfig({
                        sheetName: event.target.value,
                      })
                    }
                  />
                </label>
              ) : null}
            </div>
          </aside>
        ) : null}
      </div>

      <footer className="cwf-bottom-hud">
        <div className="cwf-zoom-dock">
          <button
            type="button"
            className="cwf-zoom-btn"
            onClick={wf.zoomOut}
          >
            -
          </button>
          <span className="cwf-zoom-value">{wf.zoomPercent}%</span>
          <button
            type="button"
            className="cwf-zoom-btn"
            onClick={wf.zoomIn}
          >
            +
          </button>
        </div>

        <div className="cwf-minimap" aria-hidden="true">
          {wf.nodes.map((node) => (
            <span
              key={node.id}
              className={
                wf.selectedNodeId === node.id
                  ? "cwf-minimap-dot cwf-minimap-dot-active"
                  : `cwf-minimap-dot cwf-minimap-${node.group}`
              }
            />
          ))}
        </div>
      </footer>

      {wf.showTemplates ? (
        <div className="campaign-modal-backdrop">
          <div className="cwf-template-modal" role="dialog" aria-modal="true">
            <div className="campaign-modal-header">
              <div>
                <h2 className="campaign-modal-title">Workflow templates</h2>
                <p className="campaign-modal-subtitle">
                  Replace the canvas with a ready-made flow across Service, Sales, or Education.
                </p>
              </div>
              <button
                type="button"
                className="blueprint-close"
                onClick={() => wf.setShowTemplates(false)}
              >
                Close
              </button>
            </div>

            <div className="cwf-template-tabs">
              {(["All", "Service", "Sales", "Education"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={
                    templateCategory === cat
                      ? "cwf-template-tab cwf-template-tab-active"
                      : "cwf-template-tab"
                  }
                  onClick={() => setTemplateCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="cwf-template-list">
              {visibleTemplates.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  className="cwf-template-card"
                  onClick={() => wf.applyTemplate(tpl.id)}
                >
                  <div className="cwf-template-top">
                    <span className="cwf-template-name">{tpl.title}</span>
                    <span className="cwf-template-badge">{tpl.category}</span>
                  </div>
                  <p className="cwf-template-desc">{tpl.description}</p>
                  <span className="cwf-template-steps">{tpl.stepSummary}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
