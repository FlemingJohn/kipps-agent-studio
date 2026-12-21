import type {
  WorkflowEditorNode,
  WorkflowPipelinePreset,
  WorkflowZoomPercent,
} from "../../types/workflowEditor";

export const workflowZoomSteps: WorkflowZoomPercent[] = [50, 74, 85, 100, 115];

export const editorWorkspaceOptions: string[] = [
  "repairo-prod",
  "repairo-staging",
  "kipps-sandbox",
];

export const editorChannelOptions: string[] = [
  "WhatsApp + Voice",
  "WhatsApp Only",
  "Voice SIP",
];

function createStandardPipeline(
  templateId: string,
  title: string,
  discoveryTitle: string,
  plannerTitle: string,
  builderTitle: string,
  verifierTitle: string,
  deployTitle: string,
): WorkflowPipelinePreset {
  const nodes: WorkflowEditorNode[] = [
    {
      id: "trigger-start",
      kind: "trigger",
      categoryLabel: "Trigger",
      title: "Manual trigger",
      subtitle: "Runs when you start it",
      rows: [
        { label: "Starts from", value: "Chat" },
        { label: "CLI", value: "Allowed" },
      ],
    },
    {
      id: "agent-discovery",
      kind: "agent",
      categoryLabel: "Agent",
      title: discoveryTitle,
      subtitle: "Kipps system agent",
      rows: [
        { label: "Model", value: "Gemini 3.7" },
        { label: "Effort", value: "Low" },
        { label: "Tools", value: "7" },
        { label: "Skills", value: "0" },
      ],
    },
    {
      id: "agent-planner",
      kind: "agent",
      categoryLabel: "Agent",
      title: plannerTitle,
      subtitle: "Kipps system agent",
      rows: [
        { label: "Model", value: "Gemini 3.7" },
        { label: "Effort", value: "Low" },
        { label: "Tools", value: "7" },
        { label: "Skills", value: "0" },
      ],
    },
    {
      id: "action-approval",
      kind: "action",
      categoryLabel: "Action",
      title: "Approval gate",
      subtitle: "Human approval",
      rows: [],
    },
    {
      id: "agent-developer",
      kind: "agent",
      categoryLabel: "Agent",
      title: builderTitle,
      subtitle: "Kipps system agent",
      hasRetryTarget: true,
      rows: [
        { label: "Model", value: "Gemini 3.7" },
        { label: "Effort", value: "Low" },
        { label: "Tools", value: "7" },
        { label: "Skills", value: "0" },
      ],
    },
    {
      id: "agent-verifier",
      kind: "agent",
      categoryLabel: "Agent",
      title: verifierTitle,
      subtitle: "Kipps system agent",
      hasRetrySource: true,
      rows: [
        { label: "Model", value: "Gemini 3.7" },
        { label: "Effort", value: "High" },
        { label: "Tools", value: "7" },
        { label: "Skills", value: "0" },
        { label: "Output", value: "Structured" },
      ],
    },
    {
      id: "condition-gate",
      kind: "condition",
      categoryLabel: "Condition",
      title: "If / else",
      subtitle: "Did trace checks pass?",
      rows: [
        { label: "If", value: "Checks passed" },
        { label: "Else", value: "Retry builder" },
      ],
    },
    {
      id: "action-deploy",
      kind: "action",
      categoryLabel: "Action",
      title: deployTitle,
      subtitle: "Applies YAML & Meta",
      rows: [
        { label: "Workspace", value: "repairo-prod" },
        { label: "Branch", value: "main" },
      ],
    },
  ];

  return {
    templateId,
    title,
    setupText: "Workspace and WhatsApp channel not configured",
    retryLabel: "Else: retry, up to 3 times",
    nodes,
  };
}

export const workflowPipelines: Record<string, WorkflowPipelinePreset> = {
  "agent-upgrades": createStandardPipeline(
    "agent-upgrades",
    "Agent model upgrades",
    "Upgrade discovery",
    "Upgrade planner",
    "Agent developer",
    "Trace verifier",
    "Apply agent diff",
  ),
  "whatsapp-upgrades": createStandardPipeline(
    "whatsapp-upgrades",
    "Agent model upgrades",
    "Upgrade discovery",
    "Upgrade planner",
    "Agent developer",
    "Trace verifier",
    "Apply agent diff",
  ),
  "trace-verification": createStandardPipeline(
    "trace-verification",
    "Trace case migration",
    "Transcript scan",
    "Assertion planner",
    "Trace migrator",
    "Doctor verifier",
    "Sync suite YAML",
  ),
  "trace-migration": createStandardPipeline(
    "trace-migration",
    "Trace suite migration",
    "Transcript scan",
    "Assertion planner",
    "Trace migrator",
    "Doctor verifier",
    "Sync suite YAML",
  ),
  "prompt-rationalization": createStandardPipeline(
    "prompt-rationalization",
    "Prompt & tool rationalization",
    "Prompt inventory",
    "Pruning planner",
    "Instruction editor",
    "Guardrail verifier",
    "Commit clean YAML",
  ),
  "silent-agent-triage": createStandardPipeline(
    "silent-agent-triage",
    "Silent-agent triage & fix",
    "Log & quota triage",
    "Repair planner",
    "Config fixer",
    "Auto-reply verifier",
    "Push verified fix",
  ),
  "webhook-regression": createStandardPipeline(
    "webhook-regression",
    "Webhook regression automation",
    "Schema discovery",
    "Payload planner",
    "Handler developer",
    "Webhook verifier",
    "Open YAML diff",
  ),
  "security-secret-scan": createStandardPipeline(
    "security-secret-scan",
    "Token & webhook guardrails",
    "Exposure discovery",
    "Masking planner",
    "Secret guard",
    "Policy verifier",
    "Lock integration",
  ),
  "feature-agent-build": createStandardPipeline(
    "feature-agent-build",
    "Feature agent development",
    "Channel discovery",
    "Flow planner",
    "Voice & WA builder",
    "Trace verifier",
    "Deploy to staging",
  ),
  "autonomous-meta-sync": createStandardPipeline(
    "autonomous-meta-sync",
    "Autonomous Meta template sync",
    "Template discovery",
    "Meta sync planner",
    "Template updater",
    "Approval verifier",
    "Publish templates",
  ),
};

export function resolvePipelineForTemplate(
  templateId: string,
  fallbackTitle?: string,
): WorkflowPipelinePreset {
  const existing = workflowPipelines[templateId];
  if (existing) {
    return existing;
  }
  return createStandardPipeline(
    templateId,
    fallbackTitle ?? "Custom agent workflow",
    "Scope discovery",
    "Run planner",
    "Agent developer",
    "QA verifier",
    "Apply to Kipps",
  );
}
