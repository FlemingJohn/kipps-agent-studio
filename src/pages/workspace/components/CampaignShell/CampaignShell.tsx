import type { ReactNode } from "react";
import { ClockIcon } from "../../../../icons/workspace/CampaignIcons";
import { ArrowLeftIcon } from "../../../../icons/workspace/WorkflowEditorIcons";
import type { CampaignItem, CampaignTab } from "../../../../types/campaigns";
import "./CampaignShell.css";

interface CampaignShellProps {
  campaign: CampaignItem;
  activeTab: CampaignTab;
  onBackToList: () => void;
  onChangeTab: (tab: CampaignTab) => void;
  onToggleStatus: () => void;
  children: ReactNode;
}

const campaignTabs: Array<{ id: CampaignTab; label: string }> = [
  { id: "workflow", label: "Workflow" },
  { id: "audience", label: "Runs & Leads" },
  { id: "analytics", label: "Analytics" },
  { id: "details", label: "Details" },
];

export function CampaignShell({
  campaign,
  activeTab,
  onBackToList,
  onChangeTab,
  onToggleStatus,
  children,
}: CampaignShellProps) {
  const isActive = campaign.status === "Active";
  const isWorkflowTab = activeTab === "workflow";

  return (
    <div className="campaign-shell">
      <header className="campaign-shell-header">
        <div className="campaign-shell-header-top">
          <div className="campaign-shell-identity">
            <button
              type="button"
              className="campaign-back-button"
              onClick={onBackToList}
            >
              <ArrowLeftIcon />
              <span>Campaigns</span>
            </button>
            <span className="campaign-breadcrumb-slash">/</span>
            <h1 className="campaign-shell-title">{campaign.name}</h1>
            <span
              className={
                isActive
                  ? "campaign-shell-status campaign-shell-status-active"
                  : "campaign-shell-status campaign-shell-status-idle"
              }
            >
              {campaign.status}
            </span>
          </div>

          <div className="campaign-shell-actions">
            <div className="campaign-window-pill">
              <ClockIcon />
              <span>{campaign.outboundWindow}</span>
            </div>
            <button
              type="button"
              className={isActive ? "button-glass" : "button-solid-white"}
              onClick={onToggleStatus}
            >
              {isActive ? "Pause campaign" : "Start campaign"}
            </button>
          </div>
        </div>

        <div className="campaign-shell-header-bottom">
          <nav className="campaign-tab-bar" aria-label="Campaign views">
            {campaignTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={
                  activeTab === tab.id
                    ? "campaign-tab-item campaign-tab-item-active"
                    : "campaign-tab-item"
                }
                onClick={() => onChangeTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="campaign-shell-stats">
            <span>{campaign.uniqueContacts} unique contacts</span>
            <span className="campaign-stat-sep">·</span>
            <span>{campaign.totalRuns} total runs</span>
            <span className="campaign-stat-sep">·</span>
            <span>{campaign.nodes.length} nodes</span>
          </div>
        </div>
      </header>

      <div
        className={
          isWorkflowTab
            ? "campaign-shell-body campaign-shell-body-bleed"
            : "campaign-shell-body"
        }
      >
        {children}
      </div>
    </div>
  );
}
