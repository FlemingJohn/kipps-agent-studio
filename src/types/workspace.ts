import type { RefObject } from "react";
import type {
  RecommendedCardIconName,
  StarterPromptIconName,
} from "./icons";

export type WorkspaceMode = "chat" | "campaigns" | "workflows";

export type TemplateCategory = "All" | "Build" | "Review" | "Test" | "Security";

export type WorkspaceIntegrationMark = "whatsapp" | "github" | "voice" | "mcp";

export interface SidebarNavItem {
  id: string;
  label: string;
}

export interface WorkspaceStarterPrompt {
  id: string;
  label: string;
  icon: StarterPromptIconName;
  promptText: string;
}

export interface RecommendedWorkflowCard {
  id: string;
  title: string;
  description: string;
  footerLabel: string;
  kind: "template" | "library";
  icon: RecommendedCardIconName;
}

export interface WorkflowTemplateItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<TemplateCategory, "All">;
  integrations: WorkspaceIntegrationMark[];
  starterPrompt: string;
}

export interface WorkspaceRecentItem {
  id: string;
  title: string;
  mode: WorkspaceMode;
  subtitle: string;
}

export interface WorkspacePageProps {
  userName: string;
  onSignOut: () => void;
}

export interface WorkspaceSidebarProps {
  mode: WorkspaceMode;
  activeNavId: string;
  userName: string;
  isCollapsed: boolean;
  recentItems: WorkspaceRecentItem[];
  onSwitchMode: (mode: WorkspaceMode) => void;
  onSelectNav: (navId: string) => void;
  onSelectRecent: (item: WorkspaceRecentItem) => void;
  onToggleCollapse: () => void;
  onTriggerSearch: () => void;
  onSignOut: () => void;
}

export interface WorkspaceChatViewProps {
  promptValue: string;
  creditsRemaining: number;
  lastExecutionOutput: string[] | null;
  onPromptChange: (value: string) => void;
  onSubmitPrompt: (persona: string, runMode: string, modelName: string) => void;
  onExploreWorkflows: () => void;
  onSelectRecommended: (card: RecommendedWorkflowCard) => void;
  onDismissOutput: () => void;
}

export interface WorkspaceWorkflowsViewProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  onCreateWorkflow: () => void;
  onSelectTemplate: (template: WorkflowTemplateItem) => void;
}
