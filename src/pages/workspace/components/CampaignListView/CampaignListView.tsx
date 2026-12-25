import { useState, type FormEvent } from "react";
import { DataTable, type DataTableColumn } from "../../../../components/DataTable/DataTable";
import { StudioSelect } from "../../../../components/StudioSelect/StudioSelect";
import {
  campaignAgentFilterOptions,
  campaignGoalOptions,
  campaignSourceOptions,
  campaignStatusOptions,
  campaignTemplates,
  campaignTimezoneOptions,
} from "../../../../data/workspace/campaignsData";
import { IntegrationBrandMark } from "../../../../icons/brand/IntegrationIcons";
import { SearchIcon } from "../../../../icons/ui/GeneralIcons";
import { MoreDotsIcon } from "../../../../icons/workspace/CampaignIcons";
import {
  CampaignFlowPreviewSvg,
  ViewGridIcon,
  ViewListIcon,
} from "../../../../icons/workspace/CampaignVisuals";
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

function getStatusClass(status: CampaignStatus): string {
  if (status === "Active") {
    return "cmp-badge cmp-badge-active";
  }
  if (status === "Paused") {
    return "cmp-badge cmp-badge-paused";
  }
  if (status === "Scheduled") {
    return "cmp-badge cmp-badge-info";
  }
  if (status === "Completed") {
    return "cmp-badge cmp-badge-accent";
  }
  return "cmp-badge cmp-badge-idle";
}

function renderChannelMarks(campaign: CampaignItem) {
  const hasWa =
    campaign.sources.some((s) => s.toLowerCase().includes("whatsapp")) ||
    campaign.nodes.some((n) => n.kind === "whatsapp-template");
  const hasVoice =
    campaign.sources.some((s) => s.toLowerCase().includes("call")) ||
    campaign.nodes.some((n) => n.kind === "phone-call");
  const hasHook = campaign.sources.some((s) =>
    s.toLowerCase().includes("webhook"),
  );

  return (
    <div className="cmp-marks">
      {hasWa ? <IntegrationBrandMark brand="whatsapp" size={14} /> : null}
      {hasVoice ? <IntegrationBrandMark brand="voice" size={14} /> : null}
      {hasHook ? <IntegrationBrandMark brand="mcp" size={14} /> : null}
    </div>
  );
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
  const [displayMode, setDisplayMode] = useState<"grid" | "table">("grid");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTimezone, setNewTimezone] = useState(
    campaignTimezoneOptions[0] ?? "Asia/Kolkata (IST)",
  );
  const [newSetupType, setNewSetupType] = useState<CampaignSetupType>("Workflow");
  const [newTemplateId, setNewTemplateId] = useState(
    campaignTemplates[0]?.id ?? "",
  );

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

  const tableColumns: DataTableColumn<CampaignItem>[] = [
    {
      key: "name",
      header: "Campaign",
      widthClass: "wide",
      render: (campaign) => (
        <div className="cmp-table-name-cell">
          <span className="cmp-table-name">{campaign.name}</span>
          <span className="cmp-table-sub">{campaign.timezone}</span>
        </div>
      ),
    },
    {
      key: "agent",
      header: "Agent",
      render: (campaign) => (
        <span className="cmp-agent-label">{campaign.agentLabel}</span>
      ),
    },
    {
      key: "channels",
      header: "Channels",
      render: (campaign) => renderChannelMarks(campaign),
    },
    {
      key: "sources",
      header: "Trigger Sources",
      render: (campaign) => (
        <div className="cmp-source-list">
          {campaign.sources.map((src) => (
            <span key={src} className="cmp-source-tag">
              {src}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: "volume",
      header: "Contacts / Runs",
      render: (campaign) => (
        <div className="cmp-table-name-cell">
          <span className="cmp-table-name">{campaign.uniqueContacts} contacts</span>
          <span className="cmp-table-sub">{campaign.totalRuns} runs</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (campaign) => (
        <span className={getStatusClass(campaign.status)}>
          <span className="cmp-badge-dot" aria-hidden="true" />
          <span>{campaign.status}</span>
        </span>
      ),
    },
    {
      key: "action",
      header: "",
      align: "right",
      widthClass: "narrow",
      render: (campaign) => (
        <div
          className="cmp-row-action-wrap"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="cmp-dots-btn"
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
            <div className="cmp-row-menu">
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  onOpenCampaign(campaign.id, "workflow");
                }}
              >
                Open canvas
              </button>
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
                  onDuplicateCampaign(campaign.id);
                }}
              >
                Duplicate
              </button>
              <button
                type="button"
                className="cmp-row-menu-danger"
                onClick={() => {
                  setOpenMenuId(null);
                  onArchiveCampaign(campaign.id);
                }}
              >
                Archive
              </button>
            </div>
          ) : null}
        </div>
      ),
    },
  ];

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
    <div className="cmp-list-shell">
      <div className="cmp-list-header">
        <div>
          <h1 className="cmp-list-heading">Campaigns</h1>
          <p className="cmp-list-sub">
            Voice and WhatsApp automation flows built from reusable node graphs.
          </p>
        </div>

        <button
          type="button"
          className="workspace-new-workflow-button"
          onClick={() => setIsCreateOpen(true)}
        >
          + New campaign
        </button>
      </div>

      <div className="cmp-list-toolbar">
        <div className="cmp-toolbar-left">
          <div className="workspace-search-box">
            <SearchIcon size={14} />
            <input
              type="text"
              className="workspace-search-input"
              placeholder="Search campaigns"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="workspace-category-tabs" role="tablist" aria-label="Campaign status">
            {campaignStatusOptions.slice(0, 5).map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={statusFilter === status}
                className={
                  statusFilter === status
                    ? "workspace-category-tab workspace-category-tab-active"
                    : "workspace-category-tab"
                }
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="cmp-toolbar-right">
          <StudioSelect
            compact
            label="Source"
            value={sourceFilter}
            options={campaignSourceOptions.map((item) => ({
              value: item,
              label: item === "All" ? "All sources" : item,
            }))}
            onChange={setSourceFilter}
          />
          <StudioSelect
            compact
            label="Goal"
            value={goalFilter}
            options={campaignGoalOptions.map((item) => ({
              value: item,
              label: item === "All" ? "All goals" : item,
            }))}
            onChange={setGoalFilter}
          />
          <StudioSelect
            compact
            label="Agent"
            value={agentFilter}
            options={campaignAgentFilterOptions.map((item) => ({
              value: item,
              label: item === "All" ? "All agents" : item,
            }))}
            onChange={setAgentFilter}
          />

          <div className="cmp-view-switch" role="tablist" aria-label="View mode">
            <button
              type="button"
              role="tab"
              aria-selected={displayMode === "grid"}
              title="Card view"
              className={
                displayMode === "grid"
                  ? "cmp-view-btn cmp-view-btn-active"
                  : "cmp-view-btn"
              }
              onClick={() => setDisplayMode("grid")}
            >
              <ViewGridIcon />
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={displayMode === "table"}
              title="Table view"
              className={
                displayMode === "table"
                  ? "cmp-view-btn cmp-view-btn-active"
                  : "cmp-view-btn"
              }
              onClick={() => setDisplayMode("table")}
            >
              <ViewListIcon />
            </button>
          </div>
        </div>
      </div>

      {displayMode === "grid" ? (
        <div className="cmp-cards-grid">
          {filteredCampaigns.map((campaign) => (
            <button
              key={campaign.id}
              type="button"
              className="cmp-card"
              onClick={() => onOpenCampaign(campaign.id, "workflow")}
            >
              <div className="cmp-card-top">
                <span className={getStatusClass(campaign.status)}>
                  <span className="cmp-badge-dot" aria-hidden="true" />
                  <span>{campaign.status}</span>
                </span>
                {renderChannelMarks(campaign)}
              </div>

              <div className="cmp-card-preview">
                <CampaignFlowPreviewSvg
                  variant={campaign.setupType === "Workflow" ? "workflow" : "inbound"}
                />
              </div>

              <div className="cmp-card-copy">
                <h2 className="cmp-card-title">{campaign.name}</h2>
                <p className="cmp-card-meta">
                  {campaign.agentLabel} · {campaign.nodes.length} nodes ·{" "}
                  {campaign.sources.join(" + ")}
                </p>
              </div>

              <div className="cmp-card-footer">
                <div className="cmp-card-stats">
                  <span className="cmp-card-stat-primary">
                    {campaign.uniqueContacts} contacts
                  </span>
                  <span className="cmp-card-stat-sep">·</span>
                  <span>{campaign.totalRuns} runs</span>
                </div>
                <span className="cmp-card-tag">{campaign.setupType}</span>
              </div>
            </button>
          ))}

          <button
            type="button"
            className="cmp-card cmp-card-create"
            onClick={() => setIsCreateOpen(true)}
          >
            <span className="cmp-create-plus">+</span>
            <span className="cmp-create-title">Create campaign</span>
            <span className="cmp-create-desc">
              Start from a Service, Sales, or Education flow template.
            </span>
          </button>
        </div>
      ) : (
        <DataTable
          columns={tableColumns}
          rows={filteredCampaigns}
          getRowKey={(item) => item.id}
          onRowClick={(item) => onOpenCampaign(item.id, "workflow")}
          emptyMessage="No campaigns match the active filters."
          footerLeft={`Showing ${filteredCampaigns.length} of ${campaigns.length} campaigns`}
          footerRight="Outbound window: 9:00 AM – 8:00 PM local · Inbound triggers run 24/7"
        />
      )}

      {isCreateOpen ? (
        <div className="cmp-modal-backdrop">
          <div className="cmp-modal-card" role="dialog" aria-modal="true">
            <div className="cmp-modal-header">
              <div>
                <h2 className="cmp-modal-title">Create campaign</h2>
                <p className="cmp-modal-subtitle">
                  Configure name, timezone, setup mode, and starter template in one step.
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

            <form className="cmp-modal-form" onSubmit={handleSubmitCreate}>
              <label className="cmp-field-group">
                <span className="cmp-field-label">Campaign name</span>
                <input
                  type="text"
                  autoFocus
                  required
                  className="cmp-field-input"
                  placeholder="e.g. post-repair-followup"
                  value={newName}
                  onChange={(event) => setNewName(event.target.value)}
                />
              </label>

              <div className="cmp-field-group">
                <span className="cmp-field-label">Region / Timezone</span>
                <StudioSelect
                  value={newTimezone}
                  options={campaignTimezoneOptions.map((tz) => ({
                    value: tz,
                    label: tz,
                  }))}
                  onChange={setNewTimezone}
                />
              </div>

              <div className="cmp-field-group">
                <span className="cmp-field-label">Setup mode</span>
                <div className="cmp-setup-grid">
                  <button
                    type="button"
                    className={
                      newSetupType === "Workflow"
                        ? "cmp-setup-option cmp-setup-option-active"
                        : "cmp-setup-option"
                    }
                    onClick={() => setNewSetupType("Workflow")}
                  >
                    <span className="cmp-setup-title">Workflow setup</span>
                    <span className="cmp-setup-desc">
                      Multi-step graph with triggers, calls, routers, and WhatsApp nodes.
                    </span>
                  </button>

                  <button
                    type="button"
                    className={
                      newSetupType === "Standard"
                        ? "cmp-setup-option cmp-setup-option-active"
                        : "cmp-setup-option"
                    }
                    onClick={() => setNewSetupType("Standard")}
                  >
                    <span className="cmp-setup-title">Standard setup</span>
                    <span className="cmp-setup-desc">
                      Single voice call or WhatsApp template per contact.
                    </span>
                  </button>
                </div>
              </div>

              {newSetupType === "Workflow" ? (
                <div className="cmp-field-group">
                  <span className="cmp-field-label">Starter template</span>
                  <StudioSelect
                    value={newTemplateId}
                    options={campaignTemplates.map((tpl) => ({
                      value: tpl.id,
                      label: `${tpl.title} (${tpl.category})`,
                    }))}
                    onChange={setNewTemplateId}
                  />
                </div>
              ) : null}

              <div className="cmp-modal-actions">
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
