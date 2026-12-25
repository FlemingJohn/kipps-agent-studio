import { KippsMark } from "../../../../icons/brand/KippsMark";
import { ArrowLeftIcon } from "../../../../icons/workspace/WorkflowEditorIcons";
import type { CampaignItem, CampaignTab } from "../../../../types/campaigns";
import "./CampaignSidebar.css";

interface CampaignSidebarProps {
  campaign: CampaignItem;
  activeTab: CampaignTab;
  userName: string;
  onBackToCampaigns: () => void;
  onSelectTab: (tab: CampaignTab) => void;
  onSignOut: () => void;
}

const pageItems: Array<{ id: CampaignTab; label: string; pathLabel: string }> = [
  { id: "analytics", label: "Analytics", pathLabel: "Performance & outcomes" },
  { id: "audience", label: "Audience", pathLabel: "Runs, leads & traces" },
  { id: "details", label: "Details", pathLabel: "Schedule & summary" },
  { id: "workflow", label: "Workflow", pathLabel: "Canvas & node editor" },
];

function CampaignPageIcon({ id }: { id: CampaignTab }) {
  if (id === "analytics") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 12.5V8.5M8 12.5V3.5M13 12.5V6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "audience") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="6.2" cy="5.6" r="2.2" stroke="currentColor" strokeWidth="1.25" />
        <path d="M2.2 12.8C2.7 10.6 4.2 9.6 6.2 9.6C8.2 9.6 9.7 10.6 10.2 12.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M10.8 4.4A2 2 0 0 1 10.8 8.2M11.6 9.8C12.8 10.2 13.5 11.2 13.8 12.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "details") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 2.4H9.5L12.5 5.4V13.6H4V2.4Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M6.2 8.2H10.2M6.2 10.8H9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.2" y="2.8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="9.8" y="9.2" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6.2 4.8H8V11.2H9.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CampaignSidebar({
  campaign,
  activeTab,
  userName,
  onBackToCampaigns,
  onSelectTab,
  onSignOut,
}: CampaignSidebarProps) {
  const avatarInitial = userName.trim().slice(0, 1).toUpperCase() || "F";

  return (
    <aside className="workspace-sidebar campaign-sidebar" aria-label="Campaign pages">
      <div className="sidebar-top-bar">
        <button
          type="button"
          className="sidebar-brand-button"
          onClick={onBackToCampaigns}
        >
          <KippsMark />
          <span>kipps</span>
        </button>
      </div>

      <button
        type="button"
        className="campaign-sidebar-back"
        onClick={onBackToCampaigns}
      >
        <ArrowLeftIcon />
        <span>Back to Campaigns</span>
      </button>

      <div className="campaign-sidebar-context">
        <div className="campaign-sidebar-name-row">
          <span className="campaign-sidebar-name">{campaign.name}</span>
          <span
            className={
              campaign.status === "Active"
                ? "campaign-sidebar-dot campaign-sidebar-dot-active"
                : "campaign-sidebar-dot"
            }
          />
        </div>
        <span className="campaign-sidebar-meta">
          {campaign.uniqueContacts} contacts · {campaign.totalRuns} runs
        </span>
      </div>

      <div className="campaign-sidebar-section-label">CAMPAIGN PAGES</div>

      <nav className="sidebar-nav-list" aria-label="Campaign navigation">
        {pageItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={
                isActive
                  ? "campaign-sidebar-nav-item campaign-sidebar-nav-active"
                  : "campaign-sidebar-nav-item"
              }
              onClick={() => onSelectTab(item.id)}
            >
              <CampaignPageIcon id={item.id} />
              <span className="campaign-sidebar-nav-copy">
                <span className="campaign-sidebar-nav-label">{item.label}</span>
                <span className="campaign-sidebar-nav-sub">{item.pathLabel}</span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-rail-spacer" />

      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-profile-row"
          onClick={onSignOut}
          title="Return to sign in"
        >
          <span className="sidebar-avatar">{avatarInitial}</span>
          <span className="sidebar-profile-copy">
            <span className="sidebar-profile-name">{userName}</span>
            <span className="sidebar-profile-plan">Free plan</span>
          </span>
        </button>
      </div>
    </aside>
  );
}
