import { DataTable, type DataTableColumn } from "../../../../components/DataTable/DataTable";
import { formatPercent } from "../../../../data/workspace/campaignsData";
import { IntegrationBrandMark } from "../../../../icons/brand/IntegrationIcons";
import {
  DeliveryRingSvg,
  OutcomeBarSvg,
} from "../../../../icons/workspace/CampaignVisuals";
import type {
  CampaignAudienceFilterPreset,
  CampaignCallMetricRow,
  CampaignItem,
  CampaignWhatsAppMetricRow,
} from "../../../../types/campaigns";
import "./CampaignAnalyticsView.css";

interface CampaignAnalyticsViewProps {
  campaign: CampaignItem;
  onInspectRuns: (filter: CampaignAudienceFilterPreset) => void;
}

export function CampaignAnalyticsView({
  campaign,
  onInspectRuns,
}: CampaignAnalyticsViewProps) {
  const callTotals = campaign.callMetrics.reduce(
    (acc, row) => ({
      success: acc.success + row.success,
      callCut: acc.callCut + row.callCut,
      missedCall: acc.missedCall + row.missedCall,
      pickedUnanswered: acc.pickedUnanswered + row.pickedUnanswered,
      failed: acc.failed + row.failed,
      voicemail: acc.voicemail + row.voicemail,
      notContacted: acc.notContacted + row.notContacted,
    }),
    {
      success: 0,
      callCut: 0,
      missedCall: 0,
      pickedUnanswered: 0,
      failed: 0,
      voicemail: 0,
      notContacted: 0,
    },
  );

  const waTotals = campaign.whatsappMetrics.reduce(
    (acc, row) => ({
      attempted: acc.attempted + row.attempted,
      sent: acc.sent + row.sent,
      delivered: acc.delivered + row.delivered,
      seen: acc.seen + row.seen,
      replied: acc.replied + row.replied,
      failed: acc.failed + row.failed,
    }),
    { attempted: 0, sent: 0, delivered: 0, seen: 0, replied: 0, failed: 0 },
  );

  const totalFailedSteps = callTotals.failed + waTotals.failed;
  const callPct =
    campaign.totalRuns > 0 ? (callTotals.success / campaign.totalRuns) * 100 : 0;
  const waDeliveryPct =
    waTotals.attempted > 0 ? (waTotals.delivered / waTotals.attempted) * 100 : 0;
  const waFailPct =
    waTotals.attempted > 0 ? (waTotals.failed / waTotals.attempted) * 100 : 0;

  const callColumns: DataTableColumn<CampaignCallMetricRow>[] = [
    {
      key: "node",
      header: "Node",
      render: (row) => <span className="ana-node-title">{row.nodeTitle}</span>,
    },
    {
      key: "success",
      header: "Success",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip ana-chip-ok">{row.success}</span>
          <span className="ana-pct">{formatPercent(row.success, campaign.totalRuns)}</span>
        </span>
      ),
    },
    {
      key: "cut",
      header: "Cut",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip">{row.callCut}</span>
          <span className="ana-pct">{formatPercent(row.callCut, campaign.totalRuns)}</span>
        </span>
      ),
    },
    {
      key: "missed",
      header: "Missed",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip">{row.missedCall}</span>
          <span className="ana-pct">{formatPercent(row.missedCall, campaign.totalRuns)}</span>
        </span>
      ),
    },
    {
      key: "failed",
      header: "Failed",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip">{row.failed}</span>
          <span className="ana-pct">{formatPercent(row.failed, campaign.totalRuns)}</span>
        </span>
      ),
    },
    {
      key: "voicemail",
      header: "Voicemail",
      align: "right",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip">{row.voicemail}</span>
          <span className="ana-pct">{formatPercent(row.voicemail, campaign.totalRuns)}</span>
        </span>
      ),
    },
  ];

  const waColumns: DataTableColumn<CampaignWhatsAppMetricRow>[] = [
    {
      key: "node",
      header: "Template Node",
      render: (row) => <span className="ana-node-title">{row.nodeTitle}</span>,
    },
    {
      key: "sent",
      header: "Sent",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip">{row.sent}</span>
          <span className="ana-pct">{formatPercent(row.sent, row.attempted)}</span>
        </span>
      ),
    },
    {
      key: "delivered",
      header: "Delivered",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip ana-chip-ok">{row.delivered}</span>
          <span className="ana-pct">{formatPercent(row.delivered, row.attempted)}</span>
        </span>
      ),
    },
    {
      key: "replied",
      header: "Replied",
      render: (row) => (
        <span className="ana-num-cell">
          <span className="ana-chip ana-chip-accent">{row.replied}</span>
          <span className="ana-pct">{formatPercent(row.replied, row.attempted)}</span>
        </span>
      ),
    },
    {
      key: "failed",
      header: "Failed",
      render: (row) =>
        row.failed > 0 ? (
          <button
            type="button"
            className="ana-drill-btn"
            onClick={() =>
              onInspectRuns({
                callStatus: "All",
                whatsappStatus: "Failed",
                query: row.nodeTitle,
              })
            }
          >
            <span className="ana-chip ana-chip-err">{row.failed}</span>
            <span className="ana-pct-err">{formatPercent(row.failed, row.attempted)}</span>
          </button>
        ) : (
          <span className="ana-num-cell">
            <span className="ana-chip">0</span>
            <span className="ana-pct">0.0%</span>
          </span>
        ),
    },
    {
      key: "reason",
      header: "Failure Detail",
      render: (row) => (
        <span className="ana-reason">{row.failureReason ?? "None"}</span>
      ),
    },
  ];

  return (
    <div className="ana-stack">
      <div className="ana-header">
        <h2 className="ana-heading">Performance analytics</h2>
        <p className="ana-sub">
          Outcome distribution with radial health indicators and clickable failure drill-downs.
        </p>
      </div>

      <div className="ana-kpi-grid">
        <div className="ana-kpi-card">
          <div className="ana-kpi-copy">
            <span className="ana-kpi-label">Total runs</span>
            <span className="ana-kpi-value">{campaign.totalRuns}</span>
            <span className="ana-kpi-note">{campaign.uniqueContacts} unique contacts</span>
          </div>
          <DeliveryRingSvg percent={100} tone="accent" />
        </div>

        <div className="ana-kpi-card">
          <div className="ana-kpi-copy">
            <span className="ana-kpi-label">Calls connected</span>
            <span className="ana-kpi-value">{callTotals.success}</span>
            <span className="ana-kpi-note">
              {formatPercent(callTotals.success, campaign.totalRuns)} of runs
            </span>
          </div>
          <DeliveryRingSvg percent={callPct} tone="info" />
        </div>

        <div className="ana-kpi-card">
          <div className="ana-kpi-copy">
            <span className="ana-kpi-label">WA delivery</span>
            <span className="ana-kpi-value">
              {formatPercent(waTotals.delivered, waTotals.attempted)}
            </span>
            <span className="ana-kpi-note">{waTotals.attempted} attempted</span>
          </div>
          <DeliveryRingSvg percent={waDeliveryPct} tone="success" />
        </div>

        <button
          type="button"
          className={
            totalFailedSteps > 0
              ? "ana-kpi-card ana-kpi-btn ana-kpi-err"
              : "ana-kpi-card ana-kpi-btn"
          }
          onClick={() =>
            onInspectRuns({
              callStatus: "All",
              whatsappStatus: "Failed",
              query: "",
            })
          }
        >
          <div className="ana-kpi-copy">
            <span className="ana-kpi-label">Failed steps</span>
            <span className="ana-kpi-value">{totalFailedSteps}</span>
            <span className="ana-kpi-note">
              {totalFailedSteps > 0 ? "Inspect failures →" : "All healthy"}
            </span>
          </div>
          <DeliveryRingSvg percent={waFailPct} tone="danger" />
        </button>
      </div>

      <section className="ana-section">
        <div className="ana-section-head">
          <div className="ana-section-title">
            <IntegrationBrandMark brand="voice" size={14} />
            <span>Voice call outcomes</span>
          </div>
          <span className="ana-section-meta">
            {campaign.callMetrics.length} active call nodes
          </span>
        </div>

        <OutcomeBarSvg
          total={Math.max(campaign.totalRuns, 1)}
          segments={[
            { key: "ok", label: "Connected", value: callTotals.success, color: "#4ade80" },
            { key: "warn", label: "Missed / Cut", value: callTotals.missedCall + callTotals.callCut, color: "#fbbf24" },
            { key: "err", label: "Failed", value: callTotals.failed, color: "#f87171" },
          ]}
        />

        <DataTable
          columns={callColumns}
          rows={campaign.callMetrics}
          getRowKey={(row) => row.nodeId}
          emptyMessage="No outbound call nodes in this campaign yet."
        />
      </section>

      <section className="ana-section">
        <div className="ana-section-head">
          <div className="ana-section-title">
            <IntegrationBrandMark brand="whatsapp" size={14} />
            <span>WhatsApp template outcomes</span>
          </div>
          <span className="ana-section-meta">
            Total attempted: {waTotals.attempted}
          </span>
        </div>

        <OutcomeBarSvg
          total={Math.max(waTotals.attempted, 1)}
          segments={[
            { key: "ok", label: "Delivered", value: waTotals.delivered, color: "#4ade80" },
            { key: "accent", label: "Replied", value: waTotals.replied, color: "#c47dff" },
            { key: "err", label: "Failed", value: waTotals.failed, color: "#f87171" },
          ]}
        />

        <DataTable
          columns={waColumns}
          rows={campaign.whatsappMetrics}
          getRowKey={(row) => row.nodeId}
          emptyMessage="No WhatsApp template nodes in this campaign yet."
        />
      </section>
    </div>
  );
}
