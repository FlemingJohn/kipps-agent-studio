import { useState, type FormEvent } from "react";
import {
  campaignAgentFilterOptions,
  campaignGoalOptions,
  campaignSourceOptions,
  campaignStatusOptions,
  campaignTemplates,
  campaignTimezoneOptions,
} from "../../../../data/workspace/campaignsData";
import { SearchIcon } from "../../../../icons/ui/GeneralIcons";
import { MoreDotsIcon } from "../../../../icons/workspace/CampaignIcons";
import type {
  CampaignItem,
  CampaignSetupType,
  CampaignStatus,
  CampaignTab,
} from "../../../../types/campaigns";
import "./CampaignListView.css";

interface CampaignListViewProps {
  campaigns: CampaignItem[];
  onOpenCampaign: (campaignId: string, initialTab?: CampaignTab) => void;
  onCreateCampaign: (
    name: string,
    timezone: string,
    setupType: CampaignSetupType,
    templateId: string,
  ) => void;
  onDuplicateCampaign: (campaignId: string) => void;
  onArchiveCampaign: (campaignId: string) => void;
}

function getStatusClassName(status: CampaignStatus): string {
  if (status === "Active") {
    return "campaign-status-pill campaign-status-active";
  }
  if (status === "Scheduled") {
    return "campaign-status-pill campaign-status-scheduled";
  }
  if (status === "Paused") {
    return "campaign-status-pill campaign-status-paused";
  }
  if (status === "Completed") {
    return "campaign-status-pill campaign-status-completed";
  }
  return "campaign-status-pill campaign-status-idle";
}

export function CampaignListView({
  campaigns,
  onOpenCampaign,
  onCreateCampaign,
  onDuplicateCampaign,
  onArchiveCampaign,
}: CampaignListViewProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "All">("All");
  const [goalFilter, setGoalFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [agentFilter, setAgentFilter] = useState("All");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTimezone, setNewTimezone] = useState(campaignTimezoneOptions[0] ?? "Asia/Kolkata (IST)");
  const [newSetupType, setNewSetupType] = useState<CampaignSetupType>("Workflow");
  const [newTemplateId, setNewTemplateId] = useState(campaignTemplates[0]?.id ?? "");

  const filteredCampaigns = campaigns.filter((item) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.agentLabel.toLowerCase().includes(normalizedQuery);
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesGoal = goalFilter === "All" || item.goal === goalFilter;
    const matchesSource =
      sourceFilter === "All" || item.sources.includes(sourceFilter);
    const matchesAgent =
      agentFilter === "All" || item.agentLabel === agentFilter;
    return (
      matchesQuery &&
      matchesStatus &&
      matchesGoal &&
      matchesSource &&
      matchesAgent
    );
  });

  function handleSubmitCreate(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const cleanName = newName.trim();
    if (cleanName.length === 0) {
      return;
    }
    onCreateCampaign(cleanName, newTimezone, newSetupType, newTemplateId);
    setNewName("");
    setIsCreateOpen(false);
  }

  return (
    <div className="campaign-list-canvas">
      <div className="campaign-list-header">
        <div>
          <h1 className="campaign-list-heading">Campaigns</h1>
          <p className="campaign-list-subheading">
            Build multi-step voice and WhatsApp outreach flows with live execution traces.
          </p>
        </div>

        <button
          type="button"
          className="button-solid-white"
          onClick={() => setIsCreateOpen(true)}
        >
          + New campaign
        </button>
      </div>

      <div className="campaign-list-toolbar">
        <div className="campaign-search-field">
          <SearchIcon size={14} />
          <input
            type="text"
            className="campaign-search-input"
            placeholder="Search campaigns by name or agent"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="campaign-filter-row">
          <label className="campaign-filter-control">
            <span className="campaign-filter-label">Status</span>
            <select
              className="campaign-filter-select"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as CampaignStatus | "All")
              }
            >
              {campaignStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All" ? "All statuses" : option}
                </option>
              ))}
            </select>
          </label>

          <label className="campaign-filter-control">
            <span className="campaign-filter-label">Goal</span>
            <select
              className="campaign-filter-select"
              value={goalFilter}
              onChange={(event) => setGoalFilter(event.target.value)}
            >
              {campaignGoalOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All" ? "All goals" : option}
                </option>
              ))}
            </select>
          </label>

          <label className="campaign-filter-control">
            <span className="campaign-filter-label">Source</span>
            <select
              className="campaign-filter-select"
              value={sourceFilter}
              onChange={(event) => setSourceFilter(event.target.value)}
            >
              {campaignSourceOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All" ? "All sources" : option}
                </option>
              ))}
            </select>
          </label>

          <label className="campaign-filter-control">
            <span className="campaign-filter-label">Agent</span>
            <select
              className="campaign-filter-select"
              value={agentFilter}
              onChange={(event) => setAgentFilter(event.target.value)}
            >
              {campaignAgentFilterOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All" ? "All agents" : option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="campaign-table-shell">
        <table className="campaign-table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Agent</th>
              <th>Goal</th>
              <th>Contacts / Runs</th>
              <th>Trigger Sources</th>
              <th>Created</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCampaigns.length === 0 ? (
              <tr>
                <td colSpan={8} className="campaign-empty-cell">
                  No campaigns match the active filters.
                </td>
              </tr>
            ) : (
              filteredCampaigns.map((campaign) => (
                <tr key={campaign.id} className="campaign-table-row">
                  <td>
                    <button
                      type="button"
                      className="campaign-name-button"
                      onClick={() => onOpenCampaign(campaign.id, "workflow")}
                    >
                      {campaign.name}
                    </button>
                  </td>
                  <td>
                    <div className="campaign-agent-cell">
                      <span
                        className={
                          campaign.agentLabel === "Configured per node"
                            ? "campaign-agent-pill"
                            : "campaign-agent-text"
                        }
                      >
                        {campaign.agentLabel}
                      </span>
                      {campaign.agentBadge ? (
                        <span className="campaign-agent-badge">
                          {campaign.agentBadge}
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="campaign-muted-cell">{campaign.goal}</td>
                  <td>
                    <button
                      type="button"
                      className="campaign-metric-link"
                      onClick={() => onOpenCampaign(campaign.id, "audience")}
                    >
                      <span className="campaign-metric-strong">
                        {campaign.uniqueContacts} contacts
                      </span>
                      <span className="campaign-metric-sub">
                        {campaign.totalRuns} runs
                      </span>
                    </button>
                  </td>
                  <td>
                    <div className="campaign-source-pills">
                      {campaign.sources.map((source) => (
                        <span key={source} className="campaign-source-pill">
                          {source}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="campaign-muted-cell">{campaign.createdAt}</td>
                  <td>
                    <span className={getStatusClassName(campaign.status)}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="campaign-action-cell">
                    <button
                      type="button"
                      className="campaign-row-menu-button"
                      aria-label={`Actions for ${campaign.name}`}
                      onClick={() =>
                        setOpenMenuId((current) =>
                          current === campaign.id ? null : campaign.id,
                        )
                      }
                    >
                      <MoreDotsIcon />
                    </button>

                    {openMenuId === campaign.id ? (
                      <div className="campaign-row-menu">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onOpenCampaign(campaign.id, "details");
                          }}
                        >
                          View details
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onOpenCampaign(campaign.id, "workflow");
                          }}
                        >
                          Edit workflow
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onDuplicateCampaign(campaign.id);
                          }}
                        >
                          Duplicate
                        </button>
                        <button
                          type="button"
                          className="campaign-row-menu-danger"
                          onClick={() => {
                            setOpenMenuId(null);
                            onArchiveCampaign(campaign.id);
                          }}
                        >
                          Archive
                        </button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="campaign-table-footer">
          <span>
            Showing {filteredCampaigns.length} of {campaigns.length}{" "}
            {campaigns.length === 1 ? "campaign" : "campaigns"}
          </span>
          <span className="campaign-footer-note">
            Outbound window: 9:00 AM – 8:00 PM local · Inbound triggers run 24/7
          </span>
        </div>
      </div>

      {isCreateOpen ? (
        <div className="campaign-modal-backdrop">
          <div className="campaign-modal-card" role="dialog" aria-modal="true">
            <div className="campaign-modal-header">
              <div>
                <h2 className="campaign-modal-title">Create campaign</h2>
                <p className="campaign-modal-subtitle">
                  Pick a setup mode and optional starter template in one step.
                </p>
              </div>
              <button
                type="button"
                className="blueprint-close"
                onClick={() => setIsCreateOpen(false)}
              >
                Close
              </button>
            </div>

            <form className="campaign-modal-form" onSubmit={handleSubmitCreate}>
              <label className="campaign-field-group">
                <span className="campaign-field-label">Campaign name</span>
                <input
                  type="text"
                  autoFocus
                  required
                  className="campaign-field-input"
                  placeholder="e.g. post-repair-followup"
                  value={newName}
                  onChange={(event) => setNewName(event.target.value)}
                />
              </label>

              <label className="campaign-field-group">
                <span className="campaign-field-label">Region / Timezone</span>
                <select
                  className="campaign-field-input"
                  value={newTimezone}
                  onChange={(event) => setNewTimezone(event.target.value)}
                >
                  {campaignTimezoneOptions.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </label>

              <div className="campaign-field-group">
                <span className="campaign-field-label">Setup mode</span>
                <div className="campaign-setup-grid">
                  <button
                    type="button"
                    className={
                      newSetupType === "Workflow"
                        ? "campaign-setup-option campaign-setup-option-active"
                        : "campaign-setup-option"
                    }
                    onClick={() => setNewSetupType("Workflow")}
                  >
                    <span className="campaign-setup-title">Workflow setup</span>
                    <span className="campaign-setup-desc">
                      Multi-step canvas with triggers, calls, routers, and WhatsApp follow-ups.
                    </span>
                  </button>

                  <button
                    type="button"
                    className={
                      newSetupType === "Standard"
                        ? "campaign-setup-option campaign-setup-option-active"
                        : "campaign-setup-option"
                    }
                    onClick={() => setNewSetupType("Standard")}
                  >
                    <span className="campaign-setup-title">Standard setup</span>
                    <span className="campaign-setup-desc">
                      Single voice call or WhatsApp template blast per contact.
                    </span>
                  </button>
                </div>
              </div>

              {newSetupType === "Workflow" ? (
                <label className="campaign-field-group">
                  <span className="campaign-field-label">Starter template</span>
                  <select
                    className="campaign-field-input"
                    value={newTemplateId}
                    onChange={(event) => setNewTemplateId(event.target.value)}
                  >
                    {campaignTemplates.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.title} ({tpl.category})
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}

              <div className="campaign-modal-actions">
                <button
                  type="button"
                  className="button-glass"
                  onClick={() => setIsCreateOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="button-solid-white">
                  Create campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
