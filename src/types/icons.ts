export type IntegrationBrandId =
  | "whatsapp"
  | "voice"
  | "shopify"
  | "aws"
  | "gcp"
  | "mcp"
  | "github";

export type PlatformMenuIconName =
  | "overview"
  | "workflows"
  | "context"
  | "sandbox"
  | "runtime"
  | "governance"
  | "intelligence";

export type PromptChipIconName = "plan" | "compare" | "tests" | "sync";

export type WorkflowNodeTone = "trigger" | "agent" | "condition" | "action";

export type StarterPromptIconName = "agent" | "plan" | "audit" | "deploy";

export type RecommendedCardIconName = "code" | "file" | "compass";

export type FooterUtilityIconKind = "started" | "cli" | "help";

export interface SizedIconProps {
  size?: number;
}

export interface ChevronIconProps {
  isOpen: boolean;
  className?: string;
}

export interface IntegrationBrandMarkProps {
  brand: IntegrationBrandId;
  size?: number;
}

export interface PromptChipIconProps {
  iconName: PromptChipIconName;
}

export interface PlatformMenuFeatureIconProps {
  name: PlatformMenuIconName;
}

export interface WorkflowCategoryIconProps {
  tone: WorkflowNodeTone;
}

export interface WorkflowBadgeIconProps {
  nodeId: string;
}

export interface SidebarNavIconProps {
  id: string;
}

export interface FooterUtilityIconProps {
  kind: FooterUtilityIconKind;
}

export interface StarterPromptIconProps {
  icon: StarterPromptIconName;
}

export interface RecommendedCardIconProps {
  icon: RecommendedCardIconName;
}

export interface EditorCategoryIconProps {
  kind: "trigger" | "agent" | "action" | "condition";
}
