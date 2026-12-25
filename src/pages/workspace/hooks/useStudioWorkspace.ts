import { useRef, useState } from "react";
import { resolvePipelineForTemplate } from "../../../data/workspace/workflowPipelinesData";
import type { WorkflowPipelinePreset } from "../../../types/workflowEditor";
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
  const [activeEditorPipeline, setActiveEditorPipeline] = useState<WorkflowPipelinePreset | null>(null);
  const templateSearchRef = useRef<HTMLInputElement | null>(null);

  function handleSwitchMode(nextMode: WorkspaceMode): void {
    setMode(nextMode);
    setActiveEditorPipeline(null);
    setActiveNavId(nextMode === "chat" ? "new-chat" : "templates");
  }

  function handleOpenNewWorkflow(): void {
    setMode("workflows");
    setActiveNavId("new-workflow");
    setActiveEditorPipeline(
      resolvePipelineForTemplate("custom-workflow", "Untitled Kipps workflow"),
    );
  }

  function handleSelectNav(navId: string): void {
    setActiveNavId(navId);
    if (navId === "new-chat") {
      setMode("chat");
      setActiveEditorPipeline(null);
      setPromptValue("");
      setLastExecutionOutput(null);
      return;
    }
    if (navId === "new-workflow") {
      handleOpenNewWorkflow();
      return;
    }
    if (navId === "campaigns") {
      setMode("campaigns");
      setActiveEditorPipeline(null);
      return;
    }
    if (navId === "templates") {
      setMode("workflows");
      setActiveEditorPipeline(null);
      return;
    }
    if (navId === "download-cli") {
      setMode("chat");
      setActiveEditorPipeline(null);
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
    setActiveEditorPipeline(null);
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
    setMode("workflows");
    setActiveNavId("templates");
    setActiveEditorPipeline(resolvePipelineForTemplate(template.id, template.title));
  }

  function handleSelectRecommended(card: RecommendedWorkflowCard): void {
    setMode("workflows");
    setActiveNavId("templates");
    setActiveEditorPipeline(resolvePipelineForTemplate(card.id, card.title));
  }

  function handleBackToTemplates(): void {
    setActiveEditorPipeline(null);
    setActiveNavId("templates");
  }

  function handleSavePipeline(workflowTitle: string, workspaceName: string): void {
    const entryId = `${Date.now()}`;
    setRecentItems((previous) => [
      {
        id: entryId,
        title: workflowTitle,
        mode: "workflows",
        subtitle: `Saved · ${workspaceName}`,
      },
      ...previous,
    ]);
  }

  function handleSelectRecent(item: WorkspaceRecentItem): void {
    if (item.mode === "workflows") {
      setMode("workflows");
      setActiveNavId("templates");
      setActiveEditorPipeline(resolvePipelineForTemplate("custom-workflow", item.title));
      return;
    }
    setActiveEditorPipeline(null);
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
    activeEditorPipeline,
    templateSearchRef,
    setPromptValue,
    handleSwitchMode,
    handleOpenNewWorkflow,
    handleSelectNav,
    handleTriggerSearch,
    handleToggleCollapse,
    handleSubmitPrompt,
    handleSelectTemplate,
    handleSelectRecommended,
    handleBackToTemplates,
    handleSavePipeline,
    handleSelectRecent,
    handleDismissOutput,
  };
}
