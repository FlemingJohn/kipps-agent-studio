import { useState } from "react";
import { DataTable, type DataTableColumn } from "../../../../components/DataTable/DataTable";
import { StudioSelect } from "../../../../components/StudioSelect/StudioSelect";
import {
  campaignCallStatusOptions,
  campaignWhatsAppStatusOptions,
} from "../../../../data/workspace/campaignsData";
import { IntegrationBrandMark } from "../../../../icons/brand/IntegrationIcons";
import { SearchIcon } from "../../../../icons/ui/GeneralIcons";
import {
  CampaignNodeIcon,
  DownloadIcon,
} from "../../../../icons/workspace/CampaignIcons";
import type {
  CampaignAudienceFilterPreset,
  CampaignCallStatus,
  CampaignItem,
  CampaignLeadRun,
  CampaignWhatsAppStatus,
} from "../../../../types/campaigns";
import "./CampaignAudienceView.css";

interface CampaignAudienceViewProps {
  campaign: CampaignItem;
  initialFilter: CampaignAudienceFilterPreset;
  onFilterChange: (next: CampaignAudienceFilterPreset) => void;
}

function getRunStatusClass(status: CampaignLeadRun["workflowStatus"]): string {
  if (status === "Completed") {
    return "aud-status-pill aud-status-ok";
  }
  if (status === "Failed") {
    return "aud-status-pill aud-status-err";
  }
  return "aud-status-pill aud-status-info";
}

export function CampaignAudienceView({
  campaign,
  initialFilter,
  onFilterChange,
}: CampaignAudienceViewProps) {
  const [selectedRunId, setSelectedRunId] = useState<string | null>(
    campaign.runs[0]?.id ?? null,
  );
  const [viewMode, setViewMode] = useState<"runs" | "unique">("runs");
  const [exportNotice, setExportNotice] = useState(false);

  const filteredRuns = campaign.runs.filter((run) => {
    const normalized = initialFilter.query.trim().toLowerCase();
    const matchesQuery =
      normalized.length === 0 ||
      run.name.toLowerCase().includes(normalized) ||
      run.phone.toLowerCase().includes(normalized) ||
      run.lastExecutedNode.toLowerCase().includes(normalized);
    const matchesCall =
      initialFilter.callStatus === "All" ||
      run.callStatus === initialFilter.callStatus;
    const matchesWa =
      initialFilter.whatsappStatus === "All" ||
      run.whatsappStatus === initialFilter.whatsappStatus;
    return matchesQuery && matchesCall && matchesWa;
  });

  const visibleRows =
    viewMode === "runs"
      ? filteredRuns
      : filteredRuns.filter(
          (run, index, list) =>
            list.findIndex((item) => item.phone === run.phone) === index,
        );

  const selectedRun =
    visibleRows.find((run) => run.id === selectedRunId) ??
    campaign.runs.find((run) => run.id === selectedRunId) ??
    null;

  const columns: DataTableColumn<CampaignLeadRun>[] = [
    {
      key: "contact",
      header: "Contact",
      render: (run) => (
        <div className="aud-cell-stack">
          <span className="aud-cell-primary">{run.name}</span>
          <span className="aud-cell-sub">{run.phone}</span>
        </div>
      ),
    },
    {
      key: "source",
      header: "Trigger",
      render: (run) => (
        <span className="aud-source-chip">
          <IntegrationBrandMark
            brand={run.source.includes("WhatsApp") ? "whatsapp" : "mcp"}
            size={12}
          />
          <span>{run.source}</span>
        </span>
      ),
    },
    {
      key: "last",
      header: "Last Executed",
      render: (run) => (
        <div className="aud-cell-stack">
          <span className="aud-cell-primary">{run.lastExecutedNode}</span>
          <span className="aud-cell-sub">{run.lastExecutedAt}</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      align: "right",
      render: (run) => (
        <span className={getRunStatusClass(run.workflowStatus)}>
          {run.workflowStatus}
        </span>
      ),
    },
  ];

  function handleExport(): void {
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 2000);
  }

  return (
    <div className="aud-layout">
      <div className="aud-main">
        <div className="aud-header">
          <div>
            <h2 className="aud-heading">Runs &amp; Leads</h2>
            <p className="aud-sub">
              Every trigger run paired with its node-by-node execution trace.
            </p>
          </div>

          <div className="aud-header-right">
            <div className="workspace-category-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "runs"}
                className={
                  viewMode === "runs"
                    ? "workspace-category-tab workspace-category-tab-active"
                    : "workspace-category-tab"
                }
                onClick={() => setViewMode("runs")}
              >
                Runs ({campaign.totalRuns})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "unique"}
                className={
                  viewMode === "unique"
                    ? "workspace-category-tab workspace-category-tab-active"
                    : "workspace-category-tab"
                }
                onClick={() => setViewMode("unique")}
              >
                Contacts ({campaign.uniqueContacts})
              </button>
            </div>

            <button
              type="button"
              className="workspace-new-workflow-button aud-export-btn"
              onClick={handleExport}
            >
              <DownloadIcon />
              <span>{exportNotice ? "Prepared" : "Export"}</span>
            </button>
          </div>
        </div>

        <div className="aud-toolbar">
          <div className="workspace-search-box aud-search-grow">
            <SearchIcon size={14} />
            <input
              type="text"
              className="workspace-search-input"
              placeholder="Search phone, name, or node"
              value={initialFilter.query}
              onChange={(event) =>
                onFilterChange({ ...initialFilter, query: event.target.value })
              }
            />
          </div>

          <StudioSelect
            compact
            searchable
            label="Call"
            value={initialFilter.callStatus}
            options={campaignCallStatusOptions.map((item) => ({
              value: item,
              label: item,
            }))}
            onChange={(next) =>
              onFilterChange({
                ...initialFilter,
                callStatus: next as CampaignCallStatus | "All",
              })
            }
          />

          <StudioSelect
            compact
            searchable
            label="WhatsApp"
            value={initialFilter.whatsappStatus}
            options={campaignWhatsAppStatusOptions.map((item) => ({
              value: item,
              label: item,
            }))}
            onChange={(next) =>
              onFilterChange({
                ...initialFilter,
                whatsappStatus: next as CampaignWhatsAppStatus | "All",
              })
            }
          />

          {initialFilter.callStatus !== "All" ||
          initialFilter.whatsappStatus !== "All" ||
          initialFilter.query.length > 0 ? (
            <button
              type="button"
              className="blueprint-close"
              onClick={() =>
                onFilterChange({
                  callStatus: "All",
                  whatsappStatus: "All",
                  query: "",
                })
              }
            >
              Reset
            </button>
          ) : null}
        </div>

        <DataTable
          columns={columns}
          rows={visibleRows}
          getRowKey={(row) => row.id}
          selectedKey={selectedRun?.id ?? null}
          onRowClick={(row) => setSelectedRunId(row.id)}
          emptyMessage="No runs match the current filters."
          footerLeft={`Showing ${visibleRows.length} execution rows`}
          footerRight="Click any row to inspect trace timeline"
        />
      </div>

      {selectedRun ? (
        <aside className="aud-trace-panel" aria-label="Execution trace">
          <div className="aud-trace-head">
            <div>
              <h3 className="aud-trace-title">{selectedRun.name}</h3>
              <p className="aud-trace-sub">{selectedRun.phone}</p>
            </div>
            <button
              type="button"
              className="blueprint-close"
              onClick={() => setSelectedRunId(null)}
            >
              Close
            </button>
          </div>

          <div className="aud-meta-row">
            <div className="aud-meta-box">
              <span className="aud-meta-key">Ticket</span>
              <span className="aud-meta-val">{selectedRun.ticketId}</span>
            </div>
            <div className="aud-meta-box">
              <span className="aud-meta-key">State</span>
              <span className="aud-meta-val">{selectedRun.ticketStatus}</span>
            </div>
          </div>

          {selectedRun.escalationReason ? (
            <div className="aud-alert">
              <span className="aud-alert-label">Escalation</span>
              <p className="aud-alert-copy">{selectedRun.escalationReason}</p>
            </div>
          ) : null}

          <div className="aud-timeline">
            {selectedRun.steps.map((step, index) => {
              const isLast = index === selectedRun.steps.length - 1;
              return (
                <div key={`${step.nodeId}-${index}`} className="aud-step-row">
                  <div className="aud-rail-col">
                    <span className={`aud-step-dot aud-dot-${step.group}`}>
                      <CampaignNodeIcon kind={step.kind} size={11} />
                    </span>
                    {!isLast ? <span className="aud-rail-line" /> : null}
                  </div>
                  <div className="aud-step-card">
                    <div className="aud-step-head">
                      <span className="aud-step-name">{step.nodeTitle}</span>
                      <span className={`aud-step-pill aud-pill-${step.status}`}>
                        {step.status}
                      </span>
                    </div>
                    <span className="aud-step-time">{step.executedAt}</span>
                    <code className="aud-step-code">{step.summary}</code>
                    {step.errorReason ? (
                      <p className="aud-step-err">{step.errorReason}</p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
