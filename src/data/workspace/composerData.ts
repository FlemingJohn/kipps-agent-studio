import type {
  RecommendedWorkflowCard,
  SidebarNavItem,
  WorkspaceStarterPrompt,
} from "../../types/workspace";

export const chatNavItems: SidebarNavItem[] = [
  { id: "new-chat", label: "New chat" },
  { id: "campaigns", label: "Campaigns" },
  { id: "create-app", label: "Create application" },
  { id: "projects", label: "Projects" },
  { id: "integrations", label: "Integrations" },
  { id: "agents", label: "Agents" },
  { id: "environments", label: "Environments" },
];

export const workflowNavItems: SidebarNavItem[] = [
  { id: "new-workflow", label: "New workflow" },
  { id: "campaigns", label: "Campaigns" },
  { id: "templates", label: "Workflow templates" },
  { id: "create-app", label: "Create application" },
  { id: "projects", label: "Projects" },
  { id: "integrations", label: "Integrations" },
  { id: "agents", label: "Agents" },
  { id: "environments", label: "Environments" },
];

export const workspacePersonas: string[] = [
  "Agent Builder",
  "Service Agent",
  "QA Guard",
  "Template Ops",
];

export const workspaceRunModes: string[] = ["Auto", "Plan first", "Diff only"];

export const workspaceModels: string[] = [
  "Gemini 3.7 Flash",
  "Gemini Live",
  "GPT-4o Azure",
];

export const workspaceSources: string[] = [
  "Start from scratch",
  "repairo/agent.yaml",
  "Import Meta templates",
];

export const workspaceComputeProfiles: string[] = [
  "2 vCPU · 2 GB (Lite)",
  "4 vCPU · 8 GB (Standard)",
  "Live Sandbox + Webhook",
];

export const workspaceStarterPrompts: WorkspaceStarterPrompt[] = [
  {
    id: "enterprise-agent",
    label: "Build a WhatsApp agent",
    icon: "agent",
    promptText:
      "Create a WhatsApp appliance service agent with safety escalation and visit booking functions",
  },
  {
    id: "idea-to-plan",
    label: "Turn my idea into a flow",
    icon: "plan",
    promptText:
      "Turn my support SOP into a YAML agent folder with router branches and fallback actions",
  },
  {
    id: "audit-silent",
    label: "Audit silent-agent rules",
    icon: "audit",
    promptText:
      "Run doctor checks across auto-reply flags, model quota limits, and disconnected workflow nodes",
  },
  {
    id: "prepare-prod",
    label: "Prepare for production",
    icon: "deploy",
    promptText:
      "Diff local agent config against live Kipps state and sync approved Meta WhatsApp templates",
  },
];

export const recommendedWorkflowCards: RecommendedWorkflowCard[] = [
  {
    id: "whatsapp-upgrades",
    title: "Agent model upgrades",
    description:
      "Upgrades a WhatsApp or voice agent step by step, comparing old and new trace behavior at each turn.",
    footerLabel: "8 steps · 5 agents",
    kind: "template",
    icon: "code",
  },
  {
    id: "trace-migration",
    title: "Trace suite migration",
    description:
      "Runs conversation regressions in batches, verifying each tool webhook asserts the expected payload.",
    footerLabel: "6 steps · 3 agents",
    kind: "template",
    icon: "file",
  },
  {
    id: "explore-all",
    title: "Explore all workflows",
    description: "Browse the full library to find a template that fits your team",
    footerLabel: "Workflow library",
    kind: "library",
    icon: "compass",
  },
];
