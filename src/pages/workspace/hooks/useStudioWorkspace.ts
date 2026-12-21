import { useRef, useState } from "react";
import type {
  RecommendedWorkflowCard,
  WorkflowTemplateItem,
  WorkspaceMode,
  WorkspaceRecentItem,
} from "../../../types/workspace";

export function useStudioWorkspace(onOpenHelp: () => void) {
  const [mode, setMode] = useState<WorkspaceMode>("chat");
  const [activeNavId, setActiveNavId] = useState<string>("new-chat");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [promptValue, setPromptValue] = useState("");
  const [creditsRemaining, setCreditsRemaining] = useState(35);
  const [recentItems, setRecentItems] = useState<WorkspaceRecentItem[]>([]);
  const [lastExecutionOutput, setLastExecutionOutput] = useState<string[] | null>(null);
  const templateSearchRef = useRef<HTMLInputElement | null>(null);

  function handleSwitchMode(nextMode: WorkspaceMode): void {
    setMode(nextMode);
    setActiveNavId(nextMode === "chat" ? "new-chat" : "templates");
  }

  function handleSelectNav(navId: string): void {
    setActiveNavId(navId);
    if (navId === "new-chat") {
      setMode("chat");
      setPromptValue("");
      setLastExecutionOutput(null);
      return;
    }
    if (navId === "templates" || navId === "new-workflow") {
      setMode("workflows");
      return;
    }
    if (navId === "download-cli") {
      setMode("chat");
      setLastExecutionOutput([
        "npm install -g @kipps/cli",
        "kipps auth login",
        "kipps ui",
      ]);
      return;
    }
    if (navId === "get-started" || navId === "help") {
      onOpenHelp();
    }
  }

  function handleTriggerSearch(): void {
    setMode("workflows");
    setActiveNavId("templates");
    setTimeout(() => {
      templateSearchRef.current?.focus();
    }, 30);
  }

  function handleToggleCollapse(): void {
    setIsSidebarCollapsed((current) => !current);
  }

  function handleSubmitPrompt(persona: string, runMode: string, modelName: string): void {
    const cleanPrompt = promptValue.trim();
    const taskTitle =
      cleanPrompt.length > 0 ? cleanPrompt : "Repairo WhatsApp service agent setup";
    const shortTitle = taskTitle.length > 34 ? `${taskTitle.slice(0, 34)}...` : taskTitle;

    const entryId = `${Date.now()}`;
    setRecentItems((previous) => [
      {
        id: entryId,
        title: shortTitle,
        mode: "chat",
        subtitle: `${persona} · ${modelName}`,
      },
      ...previous,
    ]);
    setCreditsRemaining((current) => Math.max(0, current - 1));
    setLastExecutionOutput([
      `agent: ${persona}`,
      `mode: ${runMode}   model: ${modelName}`,
      `task: "${taskTitle}"`,
      "status: validated YAML schema -> ready for kipps apply",
    ]);
  }

  function handleSelectTemplate(template: WorkflowTemplateItem): void {
    const entryId = `${Date.now()}`;
    setRecentItems((previous) => [
      {
        id: entryId,
        title: template.title,
        mode: "workflows",
        subtitle: `${template.category} workflow`,
      },
      ...previous,
    ]);
    setPromptValue(template.starterPrompt);
    setMode("chat");
    setActiveNavId("new-chat");
    setLastExecutionOutput([
      `workflow: ${template.title}`,
      `category: ${template.category}`,
      "prompt loaded into chat composer",
    ]);
  }

  function handleSelectRecommended(card: RecommendedWorkflowCard): void {
    setPromptValue(`Run workflow: ${card.title} — ${card.description}`);
    setLastExecutionOutput([
      `workflow: ${card.title}`,
      `scope: ${card.footerLabel}`,
      "prompt loaded -> press Enter or click submit to run",
    ]);
  }

  function handleSelectRecent(item: WorkspaceRecentItem): void {
    setPromptValue(item.title);
    setMode("chat");
    setActiveNavId("new-chat");
  }

  function handleDismissOutput(): void {
    setLastExecutionOutput(null);
  }

  return {
    mode,
    activeNavId,
    isSidebarCollapsed,
    promptValue,
    creditsRemaining,
    recentItems,
    lastExecutionOutput,
    templateSearchRef,
    setPromptValue,
    handleSwitchMode,
    handleSelectNav,
    handleTriggerSearch,
    handleToggleCollapse,
    handleSubmitPrompt,
    handleSelectTemplate,
    handleSelectRecommended,
    handleSelectRecent,
    handleDismissOutput,
  };
}
