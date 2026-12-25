import { useState } from "react";
import { StudioSelect } from "../../../../components/StudioSelect/StudioSelect";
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
import { CheckCircleIcon, TrashIcon } from "../../../../icons/workspace/CampaignIcons";
import {
  AlertTriangleIcon,
  EditorCategoryIcon,
  EditorNodeBadgeIcon,
  HandToolIcon,
  PointerToolIcon,
  RedoIcon,
  UndoIcon,
} from "../../../../icons/workspace/WorkflowEditorIcons";
import type {
  CampaignNodeGroup,
  CampaignWorkflowNode,
} from "../../../../types/campaigns";
import type { WorkflowEditorNodeKind } from "../../../../types/workflowEditor";
import { useCampaignWorkflow } from "./useCampaignWorkflow";
import "../WorkspaceWorkflowEditor/WorkspaceWorkflowEditor.css";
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
    description: "Webhook triggers and condition checks",
  },
  {
    id: "voice",
    label: "Voice Follow-up",
    description: "AI voice calls, retries, and escalation alerts",
  },
  {
    id: "whatsapp",
    label: "WhatsApp & Escalation",
    description: "Approved Meta templates and team alerts",
  },
  {
    id: "guardrail",
    label: "Post-call & Audit Guardrails",
    description: "Conversation-end triggers and CRM write-backs",
  },
];

function mapGroupToEditorKind(group: CampaignNodeGroup): WorkflowEditorNodeKind {
  if (group === "triggers") {
    return "trigger";
  }
  if (group === "outbound") {
    return "agent";
  }
  if (group === "logic") {
    return "condition";
  }
  return "action";
}

function getCategoryLabel(group: CampaignNodeGroup): string {
  if (group === "triggers") {
    return "Trigger";
  }
  if (group === "outbound") {
    return "Agent";
  }
  if (group === "logic") {
    return "Condition";
  }
  return "Action";
}

function getNodeRows(node: CampaignWorkflowNode): Array<{ label: string; value: string }> {
  const rows: Array<{ label: string; value: string }> = [];
  if (node.kind === "router") {
    rows.push({ label: "Field", value: node.config.contactField ?? "unset" });
    rows.push({ label: "Match", value: `${node.config.operator ?? "equals"}` });
    rows.push({ label: "Branches", value: "True / False" });
    return rows;
  }
  if (node.kind === "phone-call") {
    rows.push({ label: "Agent", value: node.config.agent ?? "Unassigned" });
    rows.push({ label: "Delay", value: node.config.delay ?? "None" });
    rows.push({ label: "Outcomes", value: `${node.ports.length} routes` });
    return rows;
  }
  if (node.kind === "whatsapp-template" || node.kind === "whatsapp-notification") {
    rows.push({ label: "Template", value: node.config.templateName ?? "unset" });
    rows.push({ label: "Delay", value: node.config.delay ?? "None" });
    return rows;
  }
  if (node.kind === "api-webhook" || node.kind === "writeback-crm") {
    rows.push({ label: "Method", value: node.config.httpMethod ?? "POST" });
    rows.push({ label: "Fields", value: `${node.config.mappedFieldsCount ?? 0} mapped` });
    return rows;
  }
  rows.push({ label: "Outputs", value: `${node.ports.length} port${node.ports.length === 1 ? "" : "s"}` });
  return rows;
}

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
            className="workspace-new-workflow-button cwf-action-btn"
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
                ? "Unsaved"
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
                const mappedKind = mapGroupToEditorKind(group.id);
                return (
                  <div key={group.id} className="cwf-palette-group">
                    <button
                      type="button"
                      className="cwf-group-toggle"
                      onClick={() =>
                        wf.setExpandedGroup(isExpanded ? null : group.id)
                      }
                    >
                      <span className="cwf-group-label-wrap">
                        <EditorCategoryIcon kind={mappedKind} />
                        <span className="cwf-group-label">{group.label}</span>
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
                            <span className="cwf-palette-icon">
                              <EditorNodeBadgeIcon kind={mappedKind} />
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
              Click a node to append it and configure fields on the right.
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
                      const mappedKind = mapGroupToEditorKind(node.group);
                      const rows = getNodeRows(node);

                      return (
                        <div key={node.id} className="cwf-node-step">
                          <div
                            role="button"
                            tabIndex={0}
                            className={
                              isSelected
                                ? "workflow-editor-card workflow-editor-card-selected"
                                : "workflow-editor-card"
                            }
                            onClick={() => wf.setSelectedNodeId(node.id)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                wf.setSelectedNodeId(node.id);
                              }
                            }}
                          >
                            {index > 0 ? (
                              <span className="editor-port editor-port-left" aria-hidden="true" />
                            ) : null}
                            {hasNext ? (
                              <span className="editor-port editor-port-right" aria-hidden="true" />
                            ) : null}

                            <div className="editor-card-topbar cwf-existing-topbar">
                              <span className="cwf-existing-cat">
                                <EditorCategoryIcon kind={mappedKind} />
                                <span>{getCategoryLabel(node.group)}</span>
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

                            <div className="editor-card-body">
                              <div className="editor-card-icon-box">
                                <EditorNodeBadgeIcon kind={mappedKind} />
                              </div>
                              <div className="editor-card-copy">
                                <span className="editor-card-title">{node.title}</span>
                                <span className="editor-card-subtitle">{node.subtitle}</span>
                              </div>
                            </div>

                            <div className="editor-card-rows">
                              {rows.map((row) => (
                                <div key={row.label} className="editor-card-row">
                                  <span className="editor-card-row-label">{row.label}</span>
                                  <span className="editor-card-row-value">{row.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {hasNext ? (
                            <div className="cwf-existing-connector" aria-hidden="true">
                              <span className="editor-connector-line" />
                            </div>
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
                <span className="cwf-inspector-type">{wf.selectedNode.kind}</span>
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
                    Evaluates a contact field and branches True or False.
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
                  <div className="cwf-field">
                    <span>Operator</span>
                    <StudioSelect
                      value={wf.selectedNode.config.operator ?? "equals"}
                      options={campaignOperatorOptions.map((op) => ({
                        value: op,
                        label: op,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ operator: val })
                      }
                    />
                  </div>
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
                  <div className="cwf-field">
                    <span>Select agent</span>
                    <StudioSelect
                      value={wf.selectedNode.config.agent ?? ""}
                      options={campaignAgentSelectOptions.map((agent) => ({
                        value: agent,
                        label: agent,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ agent: val })
                      }
                    />
                  </div>
                  <div className="cwf-field">
                    <span>Select number</span>
                    <StudioSelect
                      value={wf.selectedNode.config.phoneNumber ?? ""}
                      options={campaignPhoneNumberOptions.map((num) => ({
                        value: num,
                        label: num,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ phoneNumber: val })
                      }
                    />
                  </div>
                  <div className="cwf-field">
                    <span>Number format</span>
                    <StudioSelect
                      value={wf.selectedNode.config.dialFormat ?? ""}
                      options={campaignDialFormatOptions.map((fmt) => ({
                        value: fmt,
                        label: fmt,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ dialFormat: val })
                      }
                    />
                  </div>
                  <div className="cwf-field">
                    <span>Delay before dialing</span>
                    <StudioSelect
                      value={wf.selectedNode.config.delay ?? "None"}
                      options={campaignDelayOptions.map((delay) => ({
                        value: delay,
                        label: delay,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ delay: val })
                      }
                    />
                  </div>
                </>
              ) : null}

              {wf.selectedNode.kind === "whatsapp-template" ||
              wf.selectedNode.kind === "whatsapp-notification" ? (
                <>
                  <div className="cwf-field">
                    <span>Approved template</span>
                    <StudioSelect
                      value={wf.selectedNode.config.templateName ?? ""}
                      options={campaignTemplateOptions.map((tpl) => ({
                        value: tpl,
                        label: tpl,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ templateName: val })
                      }
                    />
                  </div>
                  <div className="cwf-field">
                    <span>Sender number</span>
                    <StudioSelect
                      value={wf.selectedNode.config.phoneNumber ?? ""}
                      options={campaignPhoneNumberOptions.map((num) => ({
                        value: num,
                        label: num,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ phoneNumber: val })
                      }
                    />
                  </div>
                  <div className="cwf-field">
                    <span>Delay</span>
                    <StudioSelect
                      value={wf.selectedNode.config.delay ?? "None"}
                      options={campaignDelayOptions.map((delay) => ({
                        value: delay,
                        label: delay,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ delay: val })
                      }
                    />
                  </div>
                </>
              ) : null}

              {wf.selectedNode.kind === "api-webhook" ||
              wf.selectedNode.kind === "writeback-crm" ? (
                <>
                  <div className="cwf-field">
                    <span>HTTP method</span>
                    <StudioSelect
                      value={wf.selectedNode.config.httpMethod ?? "POST"}
                      options={campaignHttpMethodOptions.map((method) => ({
                        value: method,
                        label: method,
                      }))}
                      onChange={(val) =>
                        wf.updateSelectedConfig({ httpMethod: val })
                      }
                    />
                  </div>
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
          <button type="button" className="cwf-zoom-btn" onClick={wf.zoomOut}>
            -
          </button>
          <span className="cwf-zoom-value">{wf.zoomPercent}%</span>
          <button type="button" className="cwf-zoom-btn" onClick={wf.zoomIn}>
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
                  : "cwf-minimap-dot"
              }
            />
          ))}
        </div>
      </footer>

      {wf.showTemplates ? (
        <div className="cmp-modal-backdrop">
          <div className="cwf-template-modal" role="dialog" aria-modal="true">
            <div className="cmp-modal-header">
              <div>
                <h2 className="cmp-modal-title">Workflow templates</h2>
                <p className="cmp-modal-subtitle">
                  Load a ready-made Service, Sales, or Education flow into the canvas.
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

            <div className="workspace-category-tabs">
              {(["All", "Service", "Sales", "Education"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={
                    templateCategory === cat
                      ? "workspace-category-tab workspace-category-tab-active"
                      : "workspace-category-tab"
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
