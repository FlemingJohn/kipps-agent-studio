import { useState } from "react";
import {
  campaignCallStatusOptions,
  campaignWhatsAppStatusOptions,
} from "../../../../data/workspace/campaignsData";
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

function getWorkflowStatusClass(status: CampaignLeadRun["workflowStatus"]): string {
  if (status === "Completed") {
    return "audience-status-pill audience-status-success";
  }
  if (status === "Failed") {
    return "audience-status-pill audience-status-danger";
  }
  return "audience-status-pill audience-status-info";
}

function getGroupClass(group: string): string {
  return `trace-node-badge trace-group-${group}`;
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

  function handleExport(): void {
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 2200);
  }

  return (
    <div className="audience-layout">
      <div className="audience-main">
        <div className="audience-header">
          <div>
            <h2 className="audience-title">Runs &amp; Leads</h2>
            <p className="audience-subtitle">
              Inspect every execution trace, distinguish repeat runs from unique contacts, and debug failed steps.
            </p>
          </div>

          <div className="audience-header-actions">
            <div className="audience-view-toggle" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "runs"}
                className={
                  viewMode === "runs"
                    ? "audience-toggle-btn audience-toggle-btn-active"
                    : "audience-toggle-btn"
                }
                onClick={() => setViewMode("runs")}
              >
                All runs ({campaign.totalRuns})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "unique"}
                className={
                  viewMode === "unique"
                    ? "audience-toggle-btn audience-toggle-btn-active"
                    : "audience-toggle-btn"
                }
                onClick={() => setViewMode("unique")}
              >
                Unique contacts ({campaign.uniqueContacts})
              </button>
            </div>

            <button
              type="button"
              className="button-glass audience-export-btn"
              onClick={handleExport}
            >
              <DownloadIcon />
              <span>{exportNotice ? "CSV prepared" : "Export CSV"}</span>
            </button>
          </div>
        </div>

        <div className="audience-toolbar">
          <div className="audience-search-box">
            <SearchIcon size={14} />
            <input
              type="text"
              className="audience-search-input"
              placeholder="Search by phone, name, or node"
              value={initialFilter.query}
              onChange={(event) =>
                onFilterChange({ ...initialFilter, query: event.target.value })
              }
            />
          </div>

          <label className="audience-select-wrap">
            <span>Call status</span>
            <select
              className="audience-select"
              value={initialFilter.callStatus}
              onChange={(event) =>
                onFilterChange({
                  ...initialFilter,
                  callStatus: event.target.value as CampaignCallStatus | "All",
                })
              }
            >
              {campaignCallStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="audience-select-wrap">
            <span>WhatsApp status</span>
            <select
              className="audience-select"
              value={initialFilter.whatsappStatus}
              onChange={(event) =>
                onFilterChange({
                  ...initialFilter,
                  whatsappStatus: event.target.value as CampaignWhatsAppStatus | "All",
                })
              }
            >
              {campaignWhatsAppStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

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
              Reset filters
            </button>
          ) : null}
        </div>

        <div className="audience-table-card">
          <table className="audience-table">
            <thead>
              <tr>
                <th>Contact</th>
                <th>Trigger Source</th>
                <th>Added</th>
                <th>Last Executed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="audience-empty">
                    No runs match the current filters.
                  </td>
                </tr>
              ) : (
                visibleRows.map((run) => {
                  const isSelected = selectedRun?.id === run.id;
                  return (
                    <tr
                      key={run.id}
                      className={
                        isSelected
                          ? "audience-row audience-row-selected"
                          : "audience-row"
                      }
                      onClick={() => setSelectedRunId(run.id)}
                    >
                      <td>
                        <div className="audience-contact-cell">
                          <span className="audience-contact-name">{run.name}</span>
                          <span className="audience-contact-phone">{run.phone}</span>
                        </div>
                      </td>
                      <td>
                        <span className="audience-source-pill">{run.source}</span>
                      </td>
                      <td className="audience-muted">{run.addedAt}</td>
                      <td>
                        <div className="audience-last-cell">
                          <span className="audience-last-node">
                            {run.lastExecutedNode}
                          </span>
                          <span className="audience-last-time">
                            {run.lastExecutedAt}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={getWorkflowStatusClass(run.workflowStatus)}>
                          {run.workflowStatus}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRun ? (
        <aside className="trace-drawer" aria-label="Lead execution trace">
          <div className="trace-drawer-header">
            <div>
              <h3 className="trace-drawer-title">Execution trace</h3>
              <p className="trace-drawer-sub">
                {selectedRun.name} · {selectedRun.phone}
              </p>
            </div>
            <button
              type="button"
              className="blueprint-close"
              onClick={() => setSelectedRunId(null)}
            >
              Close
            </button>
          </div>

          <div className="trace-meta-grid">
            <div className="trace-meta-item">
              <span className="trace-meta-label">Ticket ID</span>
              <span className="trace-meta-value">{selectedRun.ticketId}</span>
            </div>
            <div className="trace-meta-item">
              <span className="trace-meta-label">Ticket Status</span>
              <span className="trace-meta-value">{selectedRun.ticketStatus}</span>
            </div>
            <div className="trace-meta-item">
              <span className="trace-meta-label">Call Status</span>
              <span className="trace-meta-value">
                {selectedRun.callStatus ?? "None"}
              </span>
            </div>
            <div className="trace-meta-item">
              <span className="trace-meta-label">WhatsApp</span>
              <span className="trace-meta-value">
                {selectedRun.whatsappStatus ?? "None"}
              </span>
            </div>
          </div>

          {selectedRun.escalationReason ? (
            <div className="trace-alert-box">
              <span className="trace-alert-label">Escalation reason</span>
              <p className="trace-alert-text">{selectedRun.escalationReason}</p>
            </div>
          ) : null}

          <div className="trace-timeline">
            {selectedRun.steps.map((step, index) => (
              <div key={`${step.nodeId}-${index}`} className="trace-step-card">
                <div className="trace-step-top">
                  <div className="trace-step-identity">
                    <span className={getGroupClass(step.group)}>
                      <CampaignNodeIcon kind={step.kind} size={12} />
                    </span>
                    <span className="trace-step-title">{step.nodeTitle}</span>
                  </div>
                  <span className={`trace-outcome trace-outcome-${step.status}`}>
                    {step.status}
                  </span>
                </div>
                <span className="trace-step-time">{step.executedAt}</span>
                <code className="trace-step-summary">{step.summary}</code>
                {step.errorReason ? (
                  <p className="trace-step-error">{step.errorReason}</p>
                ) : null}
              </div>
            ))}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
