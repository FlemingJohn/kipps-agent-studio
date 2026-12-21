import type {
  NavigationLinkItem,
  PlatformIntegrationItem,
  PlatformMenuItem,
} from "../../types/landing";

export const navigationLinks: NavigationLinkItem[] = [
  {
    id: "platform",
    label: "Platform",
    items: [
      {
        title: "Agent Studio",
        description: "Design WhatsApp and voice agents from plain YAML files",
        targetId: "platform",
      },
      {
        title: "Kipps CLI & TUI",
        description: "Apply, diff, chat, and tail live traces from your terminal",
        targetId: "workflows",
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    items: [
      {
        title: "Service & Support",
        description: "Voice diagnosis, guided video help, and technician booking",
        targetId: "platform",
      },
      {
        title: "Lead Qualification",
        description: "Instant WhatsApp routing, reminders, and CRM sync",
        targetId: "workflows",
      },
    ],
  },
  {
    id: "why-kipps",
    label: "Why Kipps",
    items: [
      {
        title: "Agents as Code",
        description: "Version control, reviewable diffs, and zero dashboard drift",
        targetId: "platform",
      },
      {
        title: "Silent-Agent Doctor",
        description: "Catch auto-reply toggles, missing keys, and 429 quotas early",
        targetId: "workflows",
      },
    ],
  },
  { id: "workflows", label: "Workflows", href: "#workflows" },
  { id: "docs", label: "Docs", href: "#workflows" },
  { id: "pricing", label: "Pricing", href: "#pricing" },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        title: "Repairo Case Study",
        description: "How a WhatsApp + voice service agent went live in days",
        targetId: "platform",
      },
      {
        title: "Template Sync Guide",
        description: "Validate and sync Meta templates from your repo",
        targetId: "workflows",
      },
    ],
  },
];

export const platformMenuItems: PlatformMenuItem[] = [
  {
    id: "overview",
    title: "Platform overview",
    description: "Everything it takes to run AI agents at scale.",
    icon: "overview",
    targetId: "platform",
  },
  {
    id: "runtime",
    title: "Kipps CLI & Runtime",
    description: "YAML agents, channels and tool webhooks.",
    icon: "runtime",
    targetId: "platform",
  },
  {
    id: "workflows",
    title: "AI Workflows & Agents",
    description: "Workflow Studio and Saved Agents.",
    icon: "workflows",
    targetId: "workflows",
  },
  {
    id: "governance",
    title: "Governance",
    description: "Approval gates and human sign-off.",
    icon: "governance",
    targetId: "workflows",
  },
  {
    id: "context",
    title: "Context Studio",
    description: "Product & support knowledge, captured once.",
    icon: "context",
    targetId: "platform",
  },
  {
    id: "intelligence",
    title: "Trace Intelligence",
    description: "Call outcomes, latency and agent ROI.",
    icon: "intelligence",
    targetId: "workflows",
  },
  {
    id: "sandbox",
    title: "Kipps Sandbox",
    description: "Sandboxed, permissioned, always on.",
    icon: "sandbox",
    targetId: "platform",
  },
];

export const platformIntegrations: PlatformIntegrationItem[] = [
  { id: "whatsapp", name: "WhatsApp", targetId: "platform" },
  { id: "voice", name: "Voice SIP", targetId: "platform" },
  { id: "shopify", name: "Shopify", targetId: "platform" },
  { id: "aws", name: "AWS", targetId: "platform" },
  { id: "gcp", name: "Google Cloud", targetId: "platform" },
  { id: "mcp", name: "MCP", targetId: "workflows" },
];
