import type {
  TemplateCategory,
  WorkflowTemplateItem,
} from "../../types/workspace";

export const templateCategories: TemplateCategory[] = [
  "All",
  "Build",
  "Review",
  "Test",
  "Security",
];

export const workflowTemplates: WorkflowTemplateItem[] = [
  {
    id: "agent-upgrades",
    title: "Agent model upgrades",
    description:
      "Upgrades a WhatsApp or voice agent in releasable steps, comparing old and new replies at each turn.",
    category: "Build",
    integrations: ["whatsapp", "github"],
    starterPrompt: "Upgrade Repairo Service Agent from Gemini 3.6 to 3.7 with parity trace verification",
  },
  {
    id: "trace-verification",
    title: "Trace case migration",
    description:
      "Moves test transcripts to a unified doctor harness in batches, checking every webhook payload.",
    category: "Test",
    integrations: ["whatsapp", "github"],
    starterPrompt: "Migrate 12 WhatsApp E4 diagnostic transcripts to automated trace assertions",
  },
  {
    id: "prompt-rationalization",
    title: "Prompt & tool rationalization",
    description:
      "Removes duplicate instructions and unused functions with evidence, keeping critical escalation guards.",
    category: "Review",
    integrations: ["mcp", "github"],
    starterPrompt: "Audit Repairo Service Agent prompts and remove redundant webhook handlers safely",
  },
  {
    id: "silent-agent-triage",
    title: "Silent-agent triage & fix",
    description:
      "Reproduces dropped WhatsApp replies first, checks auto-reply flags and quotas, and proves the fix.",
    category: "Test",
    integrations: ["whatsapp", "voice"],
    starterPrompt: "Diagnose why incoming WhatsApp messages stopped triggering auto-reply in staging",
  },
  {
    id: "webhook-regression",
    title: "Webhook regression automation",
    description:
      "Builds your agent update with a QA guard and opens a ready-to-apply YAML diff.",
    category: "Build",
    integrations: ["github"],
    starterPrompt: "Verify confirm_visit_booking webhook against staging payloads and prepare YAML diff",
  },
  {
    id: "security-secret-scan",
    title: "Token & webhook guardrails",
    description:
      "Scans exported templates and WhatsApp integration configs to mask secrets and lock permissions.",
    category: "Security",
    integrations: ["whatsapp", "mcp"],
    starterPrompt: "Run a permission and token exposure scan across all WhatsApp integration profiles",
  },
  {
    id: "feature-agent-build",
    title: "Feature agent development",
    description:
      "Plan and build a multi-step WhatsApp + voice workflow from YAML and validate node routing.",
    category: "Build",
    integrations: ["whatsapp", "voice"],
    starterPrompt: "Create a new Lead Qualifier agent that hands off verified bookings to Voice SIP",
  },
  {
    id: "autonomous-meta-sync",
    title: "Autonomous Meta template sync",
    description:
      "Syncs utility templates, polls Meta approval states, and notifies reviewers with exact diffs.",
    category: "Build",
    integrations: ["whatsapp", "github"],
    starterPrompt: "Sync 6 utility templates with Meta and update campaign triggers automatically",
  },
];
