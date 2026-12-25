import { useState } from "react";
import { campaignNodeGroupLabels } from "../../../../data/workspace/campaignsData";
import {
  CampaignNodeIcon,
  CopyIcon,
} from "../../../../icons/workspace/CampaignIcons";
import { CampaignFlowPreviewSvg } from "../../../../icons/workspace/CampaignVisuals";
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
    <div className="det-stack">
      <div className="det-header">
        <div>
          <h2 className="det-heading">Campaign details</h2>
          <p className="det-sub">
            Runtime metadata, active trigger sources, and grouped workflow structure.
          </p>
        </div>
        <button
          type="button"
          className="workspace-new-workflow-button"
          onClick={onEditWorkflow}
        >
          Open workflow canvas
        </button>
      </div>

      <section className="det-hero-card">
        <div className="det-hero-map">
          <CampaignFlowPreviewSvg
            variant={campaign.setupType === "Workflow" ? "workflow" : "inbound"}
            wide
          />
        </div>
        <div className="det-hero-grid">
          <div className="det-meta-item">
            <span className="det-meta-key">Campaign</span>
            <span className="det-meta-val">{campaign.name}</span>
          </div>
          <div className="det-meta-item">
            <span className="det-meta-key">Campaign ID</span>
            <button type="button" className="det-copy-btn" onClick={handleCopyId}>
              <code>{campaign.id}</code>
              <CopyIcon />
              <span>{copiedId ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <div className="det-meta-item">
            <span className="det-meta-key">Timezone</span>
            <span className="det-meta-val">{campaign.timezone}</span>
          </div>
          <div className="det-meta-item">
            <span className="det-meta-key">Send Window</span>
            <span className="det-meta-val">{campaign.outboundWindow}</span>
          </div>
        </div>
      </section>

      <section className="det-card">
        <div className="det-card-head">
          <h3 className="det-card-title">Trigger sources</h3>
          <span className="det-card-meta">Derived from active trigger nodes</span>
        </div>
        <div className="det-sources-row">
          {campaign.sources.map((source) => (
            <span key={source} className="det-source-chip">
              {source}
            </span>
          ))}
        </div>
      </section>

      <section className="det-card">
        <div className="det-card-head">
          <h3 className="det-card-title">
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

        <div className="det-groups-grid">
          {groupOrder.map((group) => {
            const groupNodes = campaign.nodes.filter(
              (node) => node.group === group,
            );
            if (groupNodes.length === 0) {
              return null;
            }
            return (
              <div key={group} className="det-group-box">
                <div className="det-group-head">
                  <span className={`det-group-dot det-dot-${group}`} />
                  <span className="det-group-label">
                    {campaignNodeGroupLabels[group] ?? group}
                  </span>
                  <span className="det-group-count">{groupNodes.length}</span>
                </div>
                <div className="det-node-list">
                  {groupNodes.map((node) => (
                    <div key={node.id} className="det-node-row">
                      <span className={`det-node-icon det-icon-${group}`}>
                        <CampaignNodeIcon kind={node.kind} size={12} />
                      </span>
                      <div className="det-node-copy">
                        <span className="det-node-title">{node.title}</span>
                        <span className="det-node-sub">{node.subtitle}</span>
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
