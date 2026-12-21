import type { RunLifecycleStep, WorkflowNodeItem } from "../../types/workflow";

export const workflowNodes: WorkflowNodeItem[] = [
  {
    id: "trigger-manual",
    category: "Trigger",
    tone: "trigger",
    title: "Manual trigger",
    subtitle: "Runs when you start it",
    hasLeftPort: false,
    hasRightPort: true,
    hasBottomPort: false,
    rows: [
      { label: "Starts from", value: "Chat" },
      { label: "CLI", value: "Allowed" },
    ],
  },
  {
    id: "agent-builder",
    category: "Agent",
    tone: "agent",
    title: "Service Agent",
    subtitle: "Builds the reply flow",
    hasLeftPort: true,
    hasRightPort: true,
    hasBottomPort: true,
    rows: [
      { label: "Model", value: "Gemini 3.7", showModelMark: true },
      { label: "Channel", value: "WhatsApp" },
    ],
  },
  {
    id: "agent-qa",
    category: "Agent",
    tone: "agent",
    title: "QA Guard",
    subtitle: "Traces, doctor & parity scan",
    hasLeftPort: true,
    hasRightPort: true,
    hasBottomPort: false,
    rows: [
      { label: "Model", value: "Gemini 3.7", showModelMark: true },
      { label: "Checks", value: "High" },
      { label: "Output", value: "Structured" },
    ],
  },
  {
    id: "condition-check",
    category: "Condition",
    tone: "condition",
    title: "If / else",
    subtitle: "Did trace checks pass?",
    hasLeftPort: true,
    hasRightPort: true,
    hasBottomPort: true,
    rows: [
      { label: "If", value: "Checks passed" },
      { label: "Else", value: "Back to Agent" },
    ],
  },
  {
    id: "action-deploy",
    category: "Action",
    tone: "action",
    title: "Deploy live",
    subtitle: "Applies YAML & syncs Meta",
    hasLeftPort: true,
    hasRightPort: false,
    hasBottomPort: false,
    rows: [
      { label: "Workspace", value: "repairo-prod" },
      { label: "Base branch", value: "main" },
    ],
  },
];

export const runLifecycleSteps: RunLifecycleStep[] = [
  {
    numberLabel: "01",
    title: "Start",
    description: "WhatsApp event, CLI or schedule",
    linkedNodeId: "trigger-manual",
  },
  {
    numberLabel: "02",
    title: "Agents work",
    description: "In the Kipps studio, with scoped permissions",
    linkedNodeId: "agent-builder",
  },
  {
    numberLabel: "03",
    title: "Checks prove it",
    description: "Doctor scan, parity diff and live traces",
    linkedNodeId: "agent-qa",
  },
  {
    numberLabel: "04",
    title: "A person approves",
    description: "Pass, or back to the agent. Retries are capped",
    linkedNodeId: "condition-check",
  },
  {
    numberLabel: "05",
    title: "You get the result",
    description: "A synced live agent ready for customers",
    linkedNodeId: "action-deploy",
  },
];
