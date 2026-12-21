import { WorkspaceLayout } from "../../layouts/WorkspaceLayout/WorkspaceLayout";
import { useWorkspaceHelp } from "../../layouts/WorkspaceLayout/useWorkspaceHelp";
import type { WorkspacePageProps } from "../../types/workspace";
import { WorkspaceChatView } from "./components/WorkspaceChatView/WorkspaceChatView";
import { WorkspaceSidebar } from "./components/WorkspaceSidebar/WorkspaceSidebar";
import { WorkspaceWorkflowsView } from "./components/WorkspaceWorkflowsView/WorkspaceWorkflowsView";
import { useStudioWorkspace } from "./hooks/useStudioWorkspace";

export function WorkspacePage({ userName, onSignOut }: WorkspacePageProps) {
  const { showHelperPopover, openHelp, closeHelp, toggleHelp } = useWorkspaceHelp();
  const {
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
  } = useStudioWorkspace(openHelp);

  return (
    <WorkspaceLayout
      showHelperPopover={showHelperPopover}
      onToggleHelp={toggleHelp}
      onCloseHelp={closeHelp}
      sidebar={
        <WorkspaceSidebar
          mode={mode}
          activeNavId={activeNavId}
          userName={userName}
          isCollapsed={isSidebarCollapsed}
          recentItems={recentItems}
          onSwitchMode={handleSwitchMode}
          onSelectNav={handleSelectNav}
          onSelectRecent={handleSelectRecent}
          onToggleCollapse={handleToggleCollapse}
          onTriggerSearch={handleTriggerSearch}
          onSignOut={onSignOut}
        />
      }
    >
      {mode === "chat" ? (
        <WorkspaceChatView
          promptValue={promptValue}
          creditsRemaining={creditsRemaining}
          lastExecutionOutput={lastExecutionOutput}
          onPromptChange={setPromptValue}
          onSubmitPrompt={handleSubmitPrompt}
          onExploreWorkflows={() => handleSwitchMode("workflows")}
          onSelectRecommended={handleSelectRecommended}
          onDismissOutput={handleDismissOutput}
        />
      ) : (
        <WorkspaceWorkflowsView
          searchInputRef={templateSearchRef}
          onCreateWorkflow={() => handleSwitchMode("chat")}
          onSelectTemplate={handleSelectTemplate}
        />
      )}
    </WorkspaceLayout>
  );
}
