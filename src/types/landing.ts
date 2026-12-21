import type { ModalMode } from "./common";
import type {
  IntegrationBrandId,
  PlatformMenuIconName,
  PromptChipIconName,
} from "./icons";

export interface NavigationDropdownItem {
  title: string;
  description: string;
  targetId: string;
}

export interface NavigationLinkItem {
  id: string;
  label: string;
  href?: string;
  items?: NavigationDropdownItem[];
}

export interface PlatformMenuItem {
  id: string;
  title: string;
  description: string;
  icon: PlatformMenuIconName;
  targetId: string;
}

export interface PlatformIntegrationItem {
  id: IntegrationBrandId;
  name: string;
  targetId: string;
}

export interface QuickPromptChip {
  id: string;
  label: string;
  iconName: PromptChipIconName;
  promptText: string;
  blueprintTitle: string;
  summary: string;
  agentFilePreview: string[];
  steps: string[];
}

export interface GeneratedBlueprint {
  title: string;
  summary: string;
  agentFilePreview: string[];
  steps: string[];
}

export interface TrustedCompany {
  id: string;
  name: string;
  subtitle?: string;
}

export interface PlatformFeature {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  commandSnippet: string;
}

export interface LandingPageProps {
  showDemoModal: boolean;
  onOpenAction: (mode: ModalMode) => void;
  onCloseDemoModal: () => void;
}

export interface TopNavigationProps {
  onOpenModal: (mode: ModalMode) => void;
}

export interface PlatformMegaMenuProps {
  onSelectTarget: (targetId: string) => void;
}

export interface PromptBoxProps {
  promptText: string;
  selectedChipId: string | null;
  onPromptTextChange: (nextText: string) => void;
  onSelectChip: (chip: QuickPromptChip) => void;
  onSubmitPrompt: () => void;
}

export interface BlueprintPanelProps {
  blueprint: GeneratedBlueprint;
  onClose: () => void;
}

export interface PlatformSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}
