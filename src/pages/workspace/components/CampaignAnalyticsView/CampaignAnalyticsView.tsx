import { formatPercent } from "../../../../data/workspace/campaignsData";
import { CampaignNodeIcon } from "../../../../icons/workspace/CampaignIcons";
import type {
  CampaignAudienceFilterPreset,
  CampaignItem,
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

  return (
    <div className="analytics-stack">
      <div className="analytics-header">
        <h2 className="analytics-title">Campaign performance</h2>
        <p className="analytics-subtitle">
          Click any failed count to jump straight into matching runs and error details.
        </p>
      </div>

      <div className="analytics-kpi-grid">
        <div className="analytics-kpi-card">
          <span className="analytics-kpi-label">Total runs</span>
          <span className="analytics-kpi-value">{campaign.totalRuns}</span>
          <span className="analytics-kpi-note">Trigger executions logged</span>
        </div>

        <div className="analytics-kpi-card">
          <span className="analytics-kpi-label">Unique contacts</span>
          <span className="analytics-kpi-value">{campaign.uniqueContacts}</span>
          <span className="analytics-kpi-note">Distinct phone numbers</span>
        </div>

        <div className="analytics-kpi-card">
          <span className="analytics-kpi-label">Calls connected</span>
          <span className="analytics-kpi-value">{callTotals.success}</span>
          <span className="analytics-kpi-note">
            {formatPercent(callTotals.success, campaign.totalRuns)} of total runs
          </span>
        </div>

        <div className="analytics-kpi-card">
          <span className="analytics-kpi-label">WhatsApp attempted</span>
          <span className="analytics-kpi-value">{waTotals.attempted}</span>
          <span className="analytics-kpi-note">
            {formatPercent(waTotals.delivered, waTotals.attempted)} delivered
          </span>
        </div>

        <button
          type="button"
          className={
            totalFailedSteps > 0
              ? "analytics-kpi-card analytics-kpi-danger"
              : "analytics-kpi-card"
          }
          onClick={() =>
            onInspectRuns({
              callStatus: "All",
              whatsappStatus: "Failed",
              query: "",
            })
          }
        >
          <span className="analytics-kpi-label">Failed steps</span>
          <span className="analytics-kpi-value">{totalFailedSteps}</span>
          <span className="analytics-kpi-note">
            {totalFailedSteps > 0 ? "Inspect failures →" : "All steps healthy"}
          </span>
        </button>
      </div>

      <section className="analytics-section-card">
        <div className="analytics-section-head">
          <div className="analytics-section-title-row">
            <span className="analytics-group-icon analytics-group-voice">
              <CampaignNodeIcon kind="phone-call" size={14} />
            </span>
            <div>
              <h3 className="analytics-section-title">Call performance</h3>
              <p className="analytics-section-sub">
                Outcome breakdown for every AI voice call node
              </p>
            </div>
          </div>
        </div>

        <div className="analytics-table-scroll">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Node</th>
                <th>Success</th>
                <th>Call cut</th>
                <th>Missed</th>
                <th>Unanswered</th>
                <th>Failed</th>
                <th>Voicemail</th>
                <th>Not contacted</th>
              </tr>
            </thead>
            <tbody>
              {campaign.callMetrics.length === 0 ? (
                <tr>
                  <td colSpan={8} className="analytics-empty">
                    No outbound voice call nodes in this campaign yet.
                  </td>
                </tr>
              ) : (
                campaign.callMetrics.map((row) => (
                  <tr key={row.nodeId}>
                    <td className="analytics-node-name">{row.nodeTitle}</td>
                    <td>
                      <span className="metric-pill metric-success">{row.success}</span>
                      <span className="metric-pct">
                        {formatPercent(row.success, campaign.totalRuns)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-neutral">{row.callCut}</span>
                      <span className="metric-pct">
                        {formatPercent(row.callCut, campaign.totalRuns)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-warning">{row.missedCall}</span>
                      <span className="metric-pct">
                        {formatPercent(row.missedCall, campaign.totalRuns)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-info">{row.pickedUnanswered}</span>
                      <span className="metric-pct">
                        {formatPercent(row.pickedUnanswered, campaign.totalRuns)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-danger">{row.failed}</span>
                      <span className="metric-pct">
                        {formatPercent(row.failed, campaign.totalRuns)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-neutral">{row.voicemail}</span>
                      <span className="metric-pct">
                        {formatPercent(row.voicemail, campaign.totalRuns)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-neutral">{row.notContacted}</span>
                      <span className="metric-pct">
                        {formatPercent(row.notContacted, campaign.totalRuns)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="analytics-section-card">
        <div className="analytics-section-head">
          <div className="analytics-section-title-row">
            <span className="analytics-group-icon analytics-group-wa">
              <CampaignNodeIcon kind="whatsapp-template" size={14} />
            </span>
            <div>
              <h3 className="analytics-section-title">WhatsApp performance</h3>
              <p className="analytics-section-sub">
                Consistent percentage breakdown with actionable failure drill-downs
              </p>
            </div>
          </div>
          <span className="analytics-attempted-pill">
            Total attempted: {waTotals.attempted}
          </span>
        </div>

        <div className="analytics-table-scroll">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Node</th>
                <th>Sent</th>
                <th>Delivered</th>
                <th>Seen</th>
                <th>Replied</th>
                <th>Failed</th>
                <th>Top failure reason</th>
              </tr>
            </thead>
            <tbody>
              {campaign.whatsappMetrics.length === 0 ? (
                <tr>
                  <td colSpan={7} className="analytics-empty">
                    No WhatsApp template nodes in this campaign yet.
                  </td>
                </tr>
              ) : (
                campaign.whatsappMetrics.map((row) => (
                  <tr key={row.nodeId}>
                    <td className="analytics-node-name">{row.nodeTitle}</td>
                    <td>
                      <span className="metric-pill metric-neutral">{row.sent}</span>
                      <span className="metric-pct">
                        {formatPercent(row.sent, row.attempted)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-success">{row.delivered}</span>
                      <span className="metric-pct">
                        {formatPercent(row.delivered, row.attempted)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-info">{row.seen}</span>
                      <span className="metric-pct">
                        {formatPercent(row.seen, row.attempted)}
                      </span>
                    </td>
                    <td>
                      <span className="metric-pill metric-accent">{row.replied}</span>
                      <span className="metric-pct">
                        {formatPercent(row.replied, row.attempted)}
                      </span>
                    </td>
                    <td>
                      {row.failed > 0 ? (
                        <button
                          type="button"
                          className="metric-drill-button"
                          onClick={() =>
                            onInspectRuns({
                              callStatus: "All",
                              whatsappStatus: "Failed",
                              query: row.nodeTitle,
                            })
                          }
                        >
                          <span className="metric-pill metric-danger">{row.failed}</span>
                          <span className="metric-pct-danger">
                            {formatPercent(row.failed, row.attempted)}
                          </span>
                        </button>
                      ) : (
                        <>
                          <span className="metric-pill metric-neutral">0</span>
                          <span className="metric-pct">0.0%</span>
                        </>
                      )}
                    </td>
                    <td className="analytics-reason-cell">
                      {row.failureReason ?? "None"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
