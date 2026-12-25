export type CampaignStatus =
  | "Active"
  | "Scheduled"
  | "Paused"
  | "Completed"
  | "Not Started";

export type CampaignSetupType = "Standard" | "Workflow";

export type CampaignTab = "workflow" | "audience" | "analytics" | "details";

export type CampaignNodeGroup =
  | "triggers"
  | "outbound"
  | "notify"
  | "logic"
  | "writeback";

export type CampaignNodeKind =
  | "api-webhook"
  | "google-sheet-trigger"
  | "contact-trigger"
  | "incoming-call-trigger"
  | "whatsapp-end-trigger"
  | "phone-call"
  | "whatsapp-template"
  | "whatsapp-notification"
  | "lead-qualification"
  | "update-variable"
  | "router"
  | "writeback-sheet"
  | "writeback-crm";

export type CampaignPortTone = "accent" | "success" | "warning" | "danger" | "info";

export type CampaignCallStatus =
  | "Failed"
  | "Started"
  | "Call Cut"
  | "Missed Call"
  | "Voicemail"
  | "Picked but unanswered"
  | "Success"
  | "Not Contacted";

export type CampaignWhatsAppStatus =
  | "Queued"
  | "Sent"
  | "Delivered"
  | "Seen"
  | "Replied"
  | "Failed"
  | "Paused";

export interface CampaignNodePort {
  id: string;
  label: string;
  tone: CampaignPortTone;
}

export interface CampaignNodeConfig {
  agent?: string;
  phoneNumber?: string;
  dialFormat?: string;
  delay?: string;
  templateName?: string;
  recipient?: string;
  contactField?: string;
  operator?: string;
  matchValue?: string;
  variableName?: string;
  variableValue?: string;
  httpMethod?: string;
  endpointUrl?: string;
  headersCount?: number;
  mappedFieldsCount?: number;
  qualificationPrompt?: string;
  sheetName?: string;
}

export interface CampaignWorkflowNode {
  id: string;
  group: CampaignNodeGroup;
  kind: CampaignNodeKind;
  title: string;
  subtitle: string;
  lane: "inbound" | "voice" | "whatsapp" | "guardrail";
  ports: CampaignNodePort[];
  config: CampaignNodeConfig;
}

export interface CampaignPaletteItem {
  kind: CampaignNodeKind;
  group: CampaignNodeGroup;
  title: string;
  description: string;
  defaultPorts: CampaignNodePort[];
  defaultConfig: CampaignNodeConfig;
}

export interface CampaignPaletteGroup {
  id: CampaignNodeGroup;
  label: string;
  items: CampaignPaletteItem[];
}

export interface CampaignChecklistItem {
  id: string;
  label: string;
  detail: string;
  status: "pass" | "warning";
}

export interface CampaignTemplatePreset {
  id: string;
  title: string;
  category: "Service" | "Sales" | "Education";
  description: string;
  stepSummary: string;
  nodes: CampaignWorkflowNode[];
}

export interface CampaignRunStep {
  nodeId: string;
  nodeTitle: string;
  group: CampaignNodeGroup;
  kind: CampaignNodeKind;
  status: "success" | "false" | "true" | "failed" | "skipped";
  executedAt: string;
  summary: string;
  errorReason?: string;
}

export interface CampaignLeadRun {
  id: string;
  phone: string;
  name: string;
  source: string;
  addedAt: string;
  lastExecutedNode: string;
  lastExecutedAt: string;
  workflowStatus: "Completed" | "Running" | "Failed";
  callStatus: CampaignCallStatus | null;
  whatsappStatus: CampaignWhatsAppStatus | null;
  ticketId: string;
  ticketStatus: string;
  escalationReason?: string;
  steps: CampaignRunStep[];
}

export interface CampaignCallMetricRow {
  nodeId: string;
  nodeTitle: string;
  success: number;
  callCut: number;
  missedCall: number;
  pickedUnanswered: number;
  failed: number;
  voicemail: number;
  notContacted: number;
}

export interface CampaignWhatsAppMetricRow {
  nodeId: string;
  nodeTitle: string;
  attempted: number;
  sent: number;
  delivered: number;
  seen: number;
  replied: number;
  failed: number;
  failureReason?: string;
}

export interface CampaignItem {
  id: string;
  name: string;
  agentLabel: string;
  agentBadge?: string;
  goal: string;
  setupType: CampaignSetupType;
  totalRuns: number;
  uniqueContacts: number;
  sources: string[];
  createdAt: string;
  startDate: string;
  endDate: string;
  timezone: string;
  outboundWindow: string;
  status: CampaignStatus;
  nodes: CampaignWorkflowNode[];
  runs: CampaignLeadRun[];
  callMetrics: CampaignCallMetricRow[];
  whatsappMetrics: CampaignWhatsAppMetricRow[];
}

export interface CampaignAudienceFilterPreset {
  callStatus: CampaignCallStatus | "All";
  whatsappStatus: CampaignWhatsAppStatus | "All";
  query: string;
}

export interface CampaignUndoSnapshot {
  nodes: CampaignWorkflowNode[];
}
