import type { ReactNode } from "react";
import { ClockIcon } from "../../../../icons/workspace/CampaignIcons";
import type { CampaignItem, CampaignTab } from "../../../../types/campaigns";
import "./CampaignShell.css";

interface CampaignShellProps {
  campaign: CampaignItem;
  activeTab: CampaignTab;
  onToggleStatus: () => void;
  children: ReactNode;
}

const pageTitles: Record<CampaignTab, string> = {
  analytics: "Analytics",
  audience: "Audience",
  details: "Details",
  workflow: "Workflow",
};

export function CampaignShell({
  campaign,
  activeTab,
  onToggleStatus,
  children,
}: CampaignShellProps) {
  const isActive = campaign.status === "Active";
  const isWorkflowTab = activeTab === "workflow";

  return (
    <div className="campaign-shell">
      <header className="campaign-shell-header">
        <div className="campaign-shell-identity">
          <h1 className="campaign-shell-title">{pageTitles[activeTab]}</h1>
          <span className="campaign-breadcrumb-slash">·</span>
          <span className="campaign-shell-subname">{campaign.name}</span>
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
