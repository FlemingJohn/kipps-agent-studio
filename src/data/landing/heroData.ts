import type {
  PlatformFeature,
  QuickPromptChip,
  TrustedCompany,
} from "../../types/landing";

export const quickPromptChips: QuickPromptChip[] = [
  {
    id: "build-agent",
    label: "Plan an agent",
    iconName: "plan",
    promptText: "Build a WhatsApp appliance repair agent with safety escalation and booking",
    blueprintTitle: "Repairo Service Agent Blueprint",
    summary: "Generates agent.yaml, 3 webhook functions, and a safety-first escalation route.",
    agentFilePreview: [
      "name: Repairo Service Agent",
      "type: whatsapp",
      "model: gemini-3.7-flash",
      "autoReply: true",
      "functions: [report_issue, confirm_visit_booking, submit_rating]",
    ],
    steps: [
      "Validate agent.yaml and function schemas locally",
      "Run kipps diff to check model, auto-reply, and Meta status",
      "Apply resources and open kipps chat to test tool calls",
    ],
  },
  {
    id: "compare-workflows",
    label: "Compare workflows",
    iconName: "compare",
    promptText: "Compare save-contact-fields campaign workflow against live Kipps state",
    blueprintTitle: "Workflow Diff & Validation",
    summary: "Checks router branches, disconnected nodes, and live campaign counters.",
    agentFilePreview: [
      "(API/Webhook) -> [Router: ticket_id not empty] --true--> (save contact)",
      "                                              \\-false-> (end)",
      "nodes: 4 valid   edges: 3 valid   errors: 0",
    ],
    steps: [
      "Run kipps campaign workflow-check before deploying",
      "Preview ASCII workflow graph in the studio or TUI",
      "Start or pause campaign runs safely without UI clicks",
    ],
  },
  {
    id: "build-with-tests",
    label: "Test with traces",
    iconName: "tests",
    promptText: "Simulate an E4 AC error conversation and trace every function call",
    blueprintTitle: "Live Trace Verification",
    summary: "Runs a simulated customer conversation and captures latency and payload traces.",
    agentFilePreview: [
      "you > AC not cooling, E4 on display",
      "bot > [calls report_issue] E4 means blocked airflow.",
      "trace: report_issue.diagnose -> 200 can-fix 0.97 (315 ms)",
    ],
    steps: [
      "Send test messages directly without a second phone",
      "Inspect function latency, status, and JSON payloads",
      "Run kipps doctor to verify auto-reply, API key, and quota",
    ],
  },
  {
    id: "sync-templates",
    label: "Sync templates",
    iconName: "sync",
    promptText: "Apply 6 WhatsApp utility templates and sync approval status with Meta",
    blueprintTitle: "WhatsApp Template Sync",
    summary: "Pushes local YAML templates in one batch and pulls Meta approval statuses.",
    agentFilePreview: [
      "+ template repair_completed   UTILITY (en) -> pending",
      "= template visit_reminder     UTILITY (en) -> approved",
      "! template amc_renewal_offer  MARKETING    -> rejected",
    ],
    steps: [
      "Validate template variables and categories locally",
      "Apply all templates in one command instead of 6 screens",
      "Run kipps template sync to pull live Meta approval status",
    ],
  },
];

export const trustedCompanies: TrustedCompany[] = [
  { id: "repairo", name: "REPAIRO" },
  { id: "kaseya", name: "Kaseya" },
  { id: "dcb", name: "DCB BANK" },
  { id: "mohawk", name: "MOHAWK" },
  { id: "lucid", name: "lucid" },
];

export const platformFeatures: PlatformFeature[] = [
  {
    id: "declarative-agents",
    eyebrow: "AGENTS AS CODE",
    title: "Define agents, functions, and templates in git.",
    description:
      "Replace hours of dashboard clicking with reviewable YAML files. Diff before applying and roll out identical setups across accounts.",
    commandSnippet: "kipps diff ./repairo && kipps apply ./repairo",
  },
  {
    id: "workflow-graphs",
    eyebrow: "WORKFLOW GUARDRAILS",
    title: "Validate campaigns and catch silent failures early.",
    description:
      "Run health checks across auto-reply toggles, model keys, provider quotas, and campaign node graphs before customers notice.",
    commandSnippet: "kipps doctor && kipps campaign workflow-check",
  },
  {
    id: "live-traces",
    eyebrow: "TERMINAL OBSERVABILITY",
    title: "Chat with agents and tail tool calls in real time.",
    description:
      "Test WhatsApp and voice conversations directly from your workspace while streaming every webhook payload and latency metric.",
    commandSnippet: "kipps ui traces",
  },
];
