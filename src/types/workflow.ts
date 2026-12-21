import type { WorkflowNodeTone } from "./icons";

export interface WorkflowNodeDetailRow {
  label: string;
  value: string;
  showModelMark?: boolean;
}

export interface WorkflowNodeItem {
  id: string;
  category: string;
  tone: WorkflowNodeTone;
  title: string;
  subtitle: string;
  rows: WorkflowNodeDetailRow[];
  hasLeftPort: boolean;
  hasRightPort: boolean;
  hasBottomPort: boolean;
}

export interface RunLifecycleStep {
  numberLabel: string;
  title: string;
  description: string;
  linkedNodeId: string;
}

export interface WorkflowNodeCardProps {
  node: WorkflowNodeItem;
  isHighlighted: boolean;
  onFocusNode: (nodeId: string) => void;
  onBlurNode: () => void;
}
