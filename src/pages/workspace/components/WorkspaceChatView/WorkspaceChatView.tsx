import type { KeyboardEvent } from "react";
import {
  recommendedWorkflowCards,
  workspaceStarterPrompts,
} from "../../../../data/workspace/composerData";
import { GitHubIcon } from "../../../../icons/brand/IntegrationIcons";
import { ArrowRightIcon, ArrowUpIcon } from "../../../../icons/ui/GeneralIcons";
import {
  RecommendedCardIcon,
  StarterPromptIcon,
} from "../../../../icons/workspace/WorkspaceIcons";
import type { WorkspaceChatViewProps } from "../../../../types/workspace";
import { useWorkspaceComposer } from "../../hooks/useWorkspaceComposer";
import "./WorkspaceChatView.css";

export function WorkspaceChatView({
  promptValue,
  creditsRemaining,
  lastExecutionOutput,
  onPromptChange,
  onSubmitPrompt,
  onExploreWorkflows,
  onSelectRecommended,
  onDismissOutput,
}: WorkspaceChatViewProps) {
  const {
    selectedPersona,
    cyclePersona,
    selectedRunMode,
    cycleRunMode,
    selectedModel,
    cycleModel,
    selectedSource,
    cycleSource,
    selectedCompute,
    cycleCompute,
  } = useWorkspaceComposer();

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmitPrompt(selectedPersona, selectedRunMode, selectedModel);
    }
  }

  return (
    <div className="workspace-chat-canvas">
      <div className="workspace-chat-center">
        <h1 className="workspace-chat-heading">What should kipps work on?</h1>

        <div className="workspace-composer-stack">
          <div className="workspace-composer-card">
            <textarea
              className="workspace-textarea"
              placeholder="Describe what to build or fix. Kipps plans it, builds it and tests it."
              value={promptValue}
              onChange={(event) => onPromptChange(event.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
            />

            <div className="workspace-composer-toolbar">
              <div className="workspace-toolbar-left">
                <button
                  type="button"
                  className="workspace-plus-button"
                  title="Attach YAML or transcript"
                  onClick={() =>
                    onPromptChange(
                      promptValue.length > 0 ? promptValue : "Check repairo/agent.yaml against live staging",
                    )
                  }
                >
                  +
                </button>
                <button type="button" className="workspace-selector-pill" onClick={cyclePersona}>
                  <span>{selectedPersona}</span>
                  <span className="workspace-caret">⌄</span>
                </button>
                <span className="workspace-credits-text">Credits : {creditsRemaining}</span>
              </div>

              <div className="workspace-toolbar-right">
                <button type="button" className="workspace-selector-pill" onClick={cycleRunMode}>
                  <span>{selectedRunMode}</span>
                  <span className="workspace-caret">⌄</span>
                </button>
                <button type="button" className="workspace-selector-pill" onClick={cycleModel}>
                  <span>{selectedModel}</span>
                  <span className="workspace-caret">⌄</span>
                </button>
                <button
                  type="button"
                  className="workspace-submit-button"
                  aria-label="Run prompt"
                  onClick={() => onSubmitPrompt(selectedPersona, selectedRunMode, selectedModel)}
                >
                  <ArrowUpIcon size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="workspace-composer-footer">
            <button type="button" className="workspace-selector-pill" onClick={cycleSource}>
              <span>{selectedSource}</span>
              <span className="workspace-caret">⌄</span>
            </button>
            <button type="button" className="workspace-selector-pill" onClick={cycleCompute}>
              <span>{selectedCompute}</span>
              <span className="workspace-caret">⌄</span>
            </button>
          </div>
        </div>

        <div className="workspace-starter-chips">
          {workspaceStarterPrompts.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="workspace-starter-chip"
              onClick={() => onPromptChange(chip.promptText)}
            >
              <StarterPromptIcon icon={chip.icon} />
              <span>{chip.label}</span>
            </button>
          ))}
        </div>

        {lastExecutionOutput ? (
          <div className="workspace-output-card">
            <div className="workspace-output-header">
              <span className="workspace-output-badge">
                <span className="kipps-dot" aria-hidden="true" />
                <span>Studio Run Plan</span>
              </span>
              <button type="button" className="blueprint-close" onClick={onDismissOutput}>
                Dismiss
              </button>
            </div>
            <pre className="workspace-output-code">{lastExecutionOutput.join("\n")}</pre>
          </div>
        ) : null}

        <div className="workspace-recommended-block">
          <h2 className="workspace-recommended-heading">Recommended workflows</h2>
          <div className="workspace-recommended-grid">
            {recommendedWorkflowCards.map((card) => {
              const isLibrary = card.kind === "library";
              return (
                <button
                  key={card.id}
                  type="button"
                  className="workspace-recommended-card"
                  onClick={() => (isLibrary ? onExploreWorkflows() : onSelectRecommended(card))}
                >
                  <div className="workspace-recommended-top">
                    <span className="workspace-card-icon-box">
                      <RecommendedCardIcon icon={card.icon} />
                    </span>
                    {card.kind === "template" ? <GitHubIcon size={15} /> : null}
                  </div>
                  <div className="workspace-recommended-body">
                    <h3 className="workspace-recommended-title">{card.title}</h3>
                    <p className="workspace-recommended-description">{card.description}</p>
                  </div>
                  <div className="workspace-recommended-footer">
                    <span>{card.footerLabel}</span>
                    {isLibrary ? <ArrowRightIcon size={13} /> : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
