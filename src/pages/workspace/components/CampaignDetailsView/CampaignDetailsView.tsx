import { useState } from "react";
import { campaignNodeGroupLabels } from "../../../../data/workspace/campaignsData";
import {
  CampaignNodeIcon,
  CopyIcon,
} from "../../../../icons/workspace/CampaignIcons";
import type {
  CampaignItem,
  CampaignNodeGroup,
} from "../../../../types/campaigns";
import "./CampaignDetailsView.css";

interface CampaignDetailsViewProps {
  campaign: CampaignItem;
  onEditWorkflow: () => void;
}

const groupOrder: CampaignNodeGroup[] = [
  "triggers",
  "outbound",
  "notify",
  "logic",
  "writeback",
];

export function CampaignDetailsView({
  campaign,
  onEditWorkflow,
}: CampaignDetailsViewProps) {
  const [copiedId, setCopiedId] = useState(false);

  function handleCopyId(): void {
    navigator.clipboard?.writeText(campaign.id).catch(() => undefined);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  }

  return (
    <div className="details-stack">
      <div className="details-header">
        <div>
          <h2 className="details-title">Campaign details</h2>
          <p className="details-subtitle">
            Complete overview of runtime identity, trigger sources, scheduling rules, and grouped workflow steps.
          </p>
        </div>
        <button
          type="button"
          className="button-solid-white"
          onClick={onEditWorkflow}
        >
          Open workflow canvas
        </button>
      </div>

      <section className="details-card">
        <h3 className="details-card-title">General information</h3>
        <div className="details-info-grid">
          <div className="details-info-item">
            <span className="details-info-label">Campaign name</span>
            <span className="details-info-value">{campaign.name}</span>
          </div>
          <div className="details-info-item">
            <span className="details-info-label">Campaign ID</span>
            <button
              type="button"
              className="details-copy-button"
              onClick={handleCopyId}
            >
              <code>{campaign.id}</code>
              <CopyIcon />
              <span>{copiedId ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <div className="details-info-item">
            <span className="details-info-label">Setup mode</span>
            <span className="details-info-value">{campaign.setupType}</span>
          </div>
          <div className="details-info-item">
            <span className="details-info-label">Status</span>
            <span className="details-info-value">{campaign.status}</span>
          </div>
        </div>
      </section>

      <section className="details-card">
        <h3 className="details-card-title">Scheduling &amp; send window</h3>
        <div className="details-info-grid">
          <div className="details-info-item">
            <span className="details-info-label">Start date</span>
            <span className="details-info-value">{campaign.startDate}</span>
          </div>
          <div className="details-info-item">
            <span className="details-info-label">End date</span>
            <span className="details-info-value">{campaign.endDate}</span>
          </div>
          <div className="details-info-item">
            <span className="details-info-label">Timezone</span>
            <span className="details-info-value">{campaign.timezone}</span>
          </div>
          <div className="details-info-item">
            <span className="details-info-label">Execution window</span>
            <span className="details-info-value">{campaign.outboundWindow}</span>
          </div>
        </div>
      </section>

      <section className="details-card">
        <h3 className="details-card-title">Audience &amp; trigger sources</h3>
        <div className="details-sources-row">
          {campaign.sources.map((source) => (
            <span key={source} className="details-source-chip">
              {source}
            </span>
          ))}
        </div>
        <p className="details-helper-text">
          Trigger sources are derived automatically from the active trigger nodes on the workflow canvas.
        </p>
      </section>

      <section className="details-card">
        <div className="details-card-head-row">
          <h3 className="details-card-title">
            Workflow summary ({campaign.nodes.length} nodes)
          </h3>
          <button
            type="button"
            className="blueprint-close"
            onClick={onEditWorkflow}
          >
            Edit in canvas →
          </button>
        </div>

        <div className="details-groups-grid">
          {groupOrder.map((group) => {
            const nodesInGroup = campaign.nodes.filter(
              (node) => node.group === group,
            );
            if (nodesInGroup.length === 0) {
              return null;
            }
            return (
              <div key={group} className="details-group-panel">
                <div className="details-group-head">
                  <span className={`details-group-dot details-dot-${group}`} />
                  <span className="details-group-title">
                    {campaignNodeGroupLabels[group] ?? group}
                  </span>
                  <span className="details-group-count">
                    {nodesInGroup.length}
                  </span>
                </div>
                <div className="details-group-list">
                  {nodesInGroup.map((node) => (
                    <div key={node.id} className="details-node-row">
                      <span className={`details-node-icon details-icon-${group}`}>
                        <CampaignNodeIcon kind={node.kind} size={13} />
                      </span>
                      <div className="details-node-copy">
                        <span className="details-node-title">{node.title}</span>
                        <span className="details-node-sub">{node.subtitle}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
