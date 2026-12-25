import { WorkspaceLayout } from "../../layouts/WorkspaceLayout/WorkspaceLayout";
import { useWorkspaceHelp } from "../../layouts/WorkspaceLayout/useWorkspaceHelp";
import type { WorkspacePageProps } from "../../types/workspace";
import { CampaignAnalyticsView } from "./components/CampaignAnalyticsView/CampaignAnalyticsView";
import { CampaignAudienceView } from "./components/CampaignAudienceView/CampaignAudienceView";
import { CampaignDetailsView } from "./components/CampaignDetailsView/CampaignDetailsView";
import { CampaignListView } from "./components/CampaignListView/CampaignListView";
import { CampaignShell } from "./components/CampaignShell/CampaignShell";
import { CampaignSidebar } from "./components/CampaignSidebar/CampaignSidebar";
import { CampaignWorkflowCanvas } from "./components/CampaignWorkflowCanvas/CampaignWorkflowCanvas";
import { WorkspaceChatView } from "./components/WorkspaceChatView/WorkspaceChatView";
import { WorkspaceSidebar } from "./components/WorkspaceSidebar/WorkspaceSidebar";
import { WorkspaceWorkflowEditor } from "./components/WorkspaceWorkflowEditor/WorkspaceWorkflowEditor";
import { WorkspaceWorkflowsView } from "./components/WorkspaceWorkflowsView/WorkspaceWorkflowsView";
import { useCampaignsState } from "./hooks/useCampaignsState";
import { useStudioWorkspace } from "./hooks/useStudioWorkspace";

export function WorkspacePage({ userName, onSignOut }: WorkspacePageProps) {
  const { showHelperPopover, openHelp, closeHelp, toggleHelp } = useWorkspaceHelp();
  const campaignsState = useCampaignsState();
  const {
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
  } = useStudioWorkspace(openHelp);

  const isInsideCampaign = campaignsState.activeCampaign !== null;
  const isEditorOpen = activeEditorPipeline !== null || isInsideCampaign;

  return (
    <WorkspaceLayout
      showHelperPopover={showHelperPopover}
      isFullBleed={isEditorOpen}
      onToggleHelp={toggleHelp}
      onCloseHelp={closeHelp}
      sidebar={
        isInsideCampaign && campaignsState.activeCampaign ? (
          <CampaignSidebar
            campaign={campaignsState.activeCampaign}
            activeTab={campaignsState.activeCampaignTab}
            userName={userName}
            onBackToCampaigns={() => {
              campaignsState.closeCampaign();
              handleSelectNav("campaigns");
            }}
            onSelectTab={campaignsState.setActiveCampaignTab}
            onSignOut={onSignOut}
          />
        ) : (
          <WorkspaceSidebar
            mode={mode}
            activeNavId={activeNavId}
            userName={userName}
            isCollapsed={isSidebarCollapsed}
            recentItems={recentItems}
            onSwitchMode={(nextMode) => {
              campaignsState.closeCampaign();
              handleSwitchMode(nextMode);
            }}
            onSelectNav={(navId) => {
              if (navId === "campaigns") {
                campaignsState.closeCampaign();
              }
              handleSelectNav(navId);
            }}
            onSelectRecent={handleSelectRecent}
            onToggleCollapse={handleToggleCollapse}
            onTriggerSearch={handleTriggerSearch}
            onSignOut={onSignOut}
          />
        )
      }
    >
      {activeEditorPipeline ? (
        <WorkspaceWorkflowEditor
          key={activeEditorPipeline.templateId}
          pipeline={activeEditorPipeline}
          onBackToTemplates={handleBackToTemplates}
          onSavePipeline={handleSavePipeline}
        />
      ) : isInsideCampaign && campaignsState.activeCampaign ? (
        <CampaignShell
          campaign={campaignsState.activeCampaign}
          activeTab={campaignsState.activeCampaignTab}
          onToggleStatus={() =>
            campaignsState.toggleCampaignStatus(
              campaignsState.activeCampaign?.id ?? "",
            )
          }
        >
          {campaignsState.activeCampaignTab === "workflow" ? (
            <CampaignWorkflowCanvas
              key={campaignsState.activeCampaign.id}
              initialNodes={campaignsState.activeCampaign.nodes}
              onSaveNodes={(nextNodes) =>
                campaignsState.saveCampaignNodes(
                  campaignsState.activeCampaign?.id ?? "",
                  nextNodes,
                )
              }
            />
          ) : campaignsState.activeCampaignTab === "audience" ? (
            <CampaignAudienceView
              campaign={campaignsState.activeCampaign}
              initialFilter={campaignsState.audienceFilter}
              onFilterChange={campaignsState.setAudienceFilter}
            />
          ) : campaignsState.activeCampaignTab === "analytics" ? (
            <CampaignAnalyticsView
              campaign={campaignsState.activeCampaign}
              onInspectRuns={campaignsState.inspectFilteredRuns}
            />
          ) : (
            <CampaignDetailsView
              campaign={campaignsState.activeCampaign}
              onEditWorkflow={() =>
                campaignsState.setActiveCampaignTab("workflow")
              }
            />
          )}
        </CampaignShell>
      ) : mode === "campaigns" ? (
        <CampaignListView
          campaigns={campaignsState.campaigns}
          onOpenCampaign={campaignsState.openCampaign}
          onCreateCampaign={campaignsState.createCampaign}
          onDuplicateCampaign={campaignsState.duplicateCampaign}
          onArchiveCampaign={campaignsState.archiveCampaign}
        />
      ) : mode === "chat" ? (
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
          onCreateWorkflow={handleOpenNewWorkflow}
          onSelectTemplate={handleSelectTemplate}
        />
      )}
    </WorkspaceLayout>
  );
}
