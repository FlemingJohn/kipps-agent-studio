export type WorkflowEditorTool = "select" | "pan";

export type WorkflowEditorNodeKind = "trigger" | "agent" | "action" | "condition";

export type WorkflowZoomPercent = 50 | 74 | 85 | 100 | 115;

export interface WorkflowEditorNodeRow {
  label: string;
  value: string;
}

export interface WorkflowEditorNode {
  id: string;
  kind: WorkflowEditorNodeKind;
  categoryLabel: string;
  title: string;
  subtitle: string;
  rows: WorkflowEditorNodeRow[];
  hasRetryTarget?: boolean;
  hasRetrySource?: boolean;
}

export interface WorkflowPipelinePreset {
  templateId: string;
  title: string;
  setupText: string;
  retryLabel: string;
  nodes: WorkflowEditorNode[];
}

export interface EditorSnapshot {
  title: string;
  setupDone: boolean;
}

export interface WorkspaceWorkflowEditorProps {
  pipeline: WorkflowPipelinePreset;
  onBackToTemplates: () => void;
  onSavePipeline: (workflowTitle: string, workspaceName: string) => void;
}
