import { RetryLoopIcon } from "../../../../icons/workflow/WorkflowDiagramIcons";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  EditorCategoryIcon,
  EditorNodeBadgeIcon,
  HandToolIcon,
  PencilEditIcon,
  PointerToolIcon,
  RedoIcon,
  UndoIcon,
} from "../../../../icons/workspace/WorkflowEditorIcons";
import { WorkflowNodeBadgeIcon } from "../../../../icons/workspace/WorkspaceIcons";
import type { WorkspaceWorkflowEditorProps } from "../../../../types/workflowEditor";
import { useWorkflowEditor } from "../../hooks/useWorkflowEditor";
import "./WorkspaceWorkflowEditor.css";

export function WorkspaceWorkflowEditor({
  pipeline,
  onBackToTemplates,
  onSavePipeline,
}: WorkspaceWorkflowEditorProps) {
  const {
    workflowTitle,
    isEditingTitle,
    isSetupComplete,
    showSetupPopover,
    selectedNodeId,
    activeTool,
    zoomPercent,
    canUndo,
    canRedo,
    isSaved,
    selectedWorkspace,
    cycleWorkspace,
    selectedChannel,
    cycleChannel,
    viewportRef,
    setWorkflowTitle,
    startEditingTitle,
    finishEditingTitle,
    toggleSetupPopover,
    confirmSetup,
    setSelectedNodeId,
    setActiveTool,
    zoomOut,
    zoomIn,
    undo,
    redo,
    handleCanvasMouseDown,
    handleCanvasMouseMove,
    handleCanvasMouseUp,
    handleSave,
  } = useWorkflowEditor(pipeline, onSavePipeline);

  const retryTargetIndex = pipeline.nodes.findIndex((node) => node.hasRetryTarget);
  const retrySourceIndex = pipeline.nodes.findIndex((node) => node.hasRetrySource);
  const showRetryBridge = retryTargetIndex !== -1 && retrySourceIndex > retryTargetIndex;

  return (
    <div className="workflow-editor-shell">
      <header className="workflow-editor-topbar">
        <div className="workflow-editor-header-left">
          <button
            type="button"
            className="workflow-editor-back-button"
            title="Back to Workflow templates"
            onClick={onBackToTemplates}
          >
            <ArrowLeftIcon />
          </button>

          <div className="workflow-editor-title-icon">
            <WorkflowNodeBadgeIcon />
          </div>

          <div className="workflow-editor-title-stack">
            <div className="workflow-editor-title-row">
              {isEditingTitle ? (
                <input
                  type="text"
                  autoFocus
                  className="workflow-editor-title-input"
                  value={workflowTitle}
                  onChange={(event) => setWorkflowTitle(event.target.value)}
                  onBlur={() => finishEditingTitle(workflowTitle)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      finishEditingTitle(workflowTitle);
                    }
                  }}
                />
              ) : (
                <>
                  <h1 className="workflow-editor-heading">{workflowTitle}</h1>
                  <button
                    type="button"
                    className="workflow-editor-rename-button"
                    title="Rename workflow"
                    onClick={startEditingTitle}
                  >
                    <PencilEditIcon />
                  </button>
                </>
              )}

              <span
                className={
                  isSetupComplete
                    ? "workflow-status-badge workflow-status-ready"
                    : "workflow-status-badge workflow-status-pending"
                }
              >
                <span className="workflow-status-dot" aria-hidden="true" />
                <span>{isSetupComplete ? "Ready" : "Setup needed"}</span>
              </span>
            </div>

            <p className="workflow-editor-subtext">
              {isSetupComplete
                ? `${selectedWorkspace} · ${selectedChannel}`
                : pipeline.setupText}
            </p>
          </div>
        </div>

        <button
          type="button"
          className={
            isSetupComplete || canUndo
              ? "workflow-save-button workflow-save-button-active"
              : "workflow-save-button"
          }
          onClick={handleSave}
        >
          {isSaved ? "Saved" : "Save workflow"}
        </button>
      </header>

      <div
        ref={viewportRef}
        className={
          activeTool === "pan"
            ? "workflow-editor-viewport workflow-editor-viewport-pan"
            : "workflow-editor-viewport"
        }
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
      >
        <div className="workflow-setup-banner-wrap">
          <button
            type="button"
            className={
              isSetupComplete
                ? "workflow-setup-pill workflow-setup-pill-done"
                : "workflow-setup-pill"
            }
            onClick={toggleSetupPopover}
          >
            <AlertTriangleIcon />
            <span>{isSetupComplete ? "Setup complete · 1/1" : "Complete setup · 0/1"}</span>
          </button>

          {showSetupPopover ? (
            <div className="workflow-setup-popover">
              <div className="workflow-setup-popover-title">Connect Kipps runtime target</div>
              <div className="workflow-setup-row">
                <span className="workflow-setup-label">Workspace</span>
                <button type="button" className="workflow-setup-cycle" onClick={cycleWorkspace}>
                  {selectedWorkspace} ⌄
                </button>
              </div>
              <div className="workflow-setup-row">
                <span className="workflow-setup-label">Channel</span>
                <button type="button" className="workflow-setup-cycle" onClick={cycleChannel}>
                  {selectedChannel} ⌄
                </button>
              </div>
              <button
                type="button"
                className="button-solid-white workflow-setup-confirm"
                onClick={confirmSetup}
              >
                Mark setup complete
              </button>
            </div>
          ) : null}
        </div>

        <div className={`workflow-canvas-stage workflow-canvas-zoom-${zoomPercent}`}>
          <div className="workflow-canvas-row">
            {pipeline.nodes.map((node, index) => {
              const isSelected = selectedNodeId === node.id;
              const isCompact = node.rows.length === 0;
              const hasNext = index < pipeline.nodes.length - 1;
              return (
                <div key={node.id} className="workflow-canvas-step-group">
                  <div className="workflow-canvas-node-column">
                    <button
                      type="button"
                      className={
                        isSelected
                          ? "workflow-editor-card workflow-editor-card-selected"
                          : "workflow-editor-card"
                      }
                      onClick={() => {
                        if (activeTool === "select") {
                          setSelectedNodeId(node.id);
                        }
                      }}
                    >
                      {index > 0 ? <span className="editor-port editor-port-left" aria-hidden="true" /> : null}
                      {hasNext ? <span className="editor-port editor-port-right" aria-hidden="true" /> : null}
                      {node.hasRetryTarget || node.hasRetrySource ? (
                        <span className="editor-port editor-port-bottom" aria-hidden="true" />
                      ) : null}

                      <div className="editor-card-topbar">
                        <EditorCategoryIcon kind={node.kind} />
                        <span>{node.categoryLabel}</span>
                      </div>

                      <div className={isCompact ? "editor-card-body editor-card-body-compact" : "editor-card-body"}>
                        <div className="editor-card-icon-box">
                          <EditorNodeBadgeIcon kind={node.kind} />
                        </div>
                        <div className="editor-card-copy">
                          <span className="editor-card-title">{node.title}</span>
                          <span className="editor-card-subtitle">{node.subtitle}</span>
                        </div>
                      </div>

                      {node.rows.length > 0 ? (
                        <div className="editor-card-rows">
                          {node.rows.map((row) => (
                            <div key={row.label} className="editor-card-row">
                              <span className="editor-card-row-label">{row.label}</span>
                              <span className="editor-card-row-value">{row.value}</span>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </button>

                    {showRetryBridge && node.hasRetryTarget ? (
                      <div className="editor-retry-loop" aria-hidden="true">
                        <span className="editor-retry-pill">
                          <RetryLoopIcon />
                          <span>{pipeline.retryLabel}</span>
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {hasNext ? (
                    <div className="editor-connector" aria-hidden="true">
                      <span className="editor-connector-line" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="workflow-controls-left">
        <button
          type="button"
          className="workflow-control-icon"
          disabled={!canUndo}
          title="Undo"
          onClick={undo}
        >
          <UndoIcon />
        </button>
        <button
          type="button"
          className="workflow-control-icon"
          disabled={!canRedo}
          title="Redo"
          onClick={redo}
        >
          <RedoIcon />
        </button>
      </div>

      <div className="workflow-controls-center">
        <button
          type="button"
          className={
            activeTool === "select"
              ? "workflow-control-icon workflow-control-icon-active"
              : "workflow-control-icon"
          }
          title="Select nodes"
          onClick={() => setActiveTool("select")}
        >
          <PointerToolIcon />
        </button>
        <button
          type="button"
          className={
            activeTool === "pan"
              ? "workflow-control-icon workflow-control-icon-active"
              : "workflow-control-icon"
          }
          title="Pan canvas"
          onClick={() => setActiveTool("pan")}
        >
          <HandToolIcon />
        </button>
      </div>

      <div className="workflow-controls-right">
        <div className="workflow-minimap" aria-hidden="true">
          <div className="workflow-minimap-track">
            {pipeline.nodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              const isCompact = node.rows.length === 0;
              return (
                <span
                  key={node.id}
                  className={
                    isSelected
                      ? "workflow-minimap-node workflow-minimap-node-active"
                      : isCompact
                        ? "workflow-minimap-node workflow-minimap-node-compact"
                        : "workflow-minimap-node"
                  }
                />
              );
            })}
          </div>
        </div>

        <div className="workflow-zoom-bar">
          <button
            type="button"
            className="workflow-control-icon"
            title="Zoom out"
            onClick={zoomOut}
          >
            -
          </button>
          <span className="workflow-zoom-label">{zoomPercent}%</span>
          <button
            type="button"
            className="workflow-control-icon"
            title="Zoom in"
            onClick={zoomIn}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
