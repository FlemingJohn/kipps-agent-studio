interface CampaignFlowPreviewSvgProps {
  variant: "workflow" | "inbound";
  wide?: boolean;
}

export function CampaignFlowPreviewSvg({
  variant,
  wide = false,
}: CampaignFlowPreviewSvgProps) {
  if (variant === "inbound") {
    return (
      <svg
        className={wide ? "campaign-preview-svg campaign-preview-wide" : "campaign-preview-svg"}
        viewBox="0 0 320 76"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M58 38H126M196 38H264"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <rect x="14" y="20" width="44" height="36" rx="8" fill="#13101b" stroke="rgba(96,165,250,0.45)" />
        <circle cx="36" cy="38" r="6" fill="rgba(96,165,250,0.22)" stroke="#60a5fa" strokeWidth="1.2" />
        <rect x="126" y="16" width="70" height="44" rx="8" fill="#13101b" stroke="rgba(196,125,255,0.55)" />
        <rect x="138" y="28" width="46" height="6" rx="3" fill="rgba(248,250,252,0.72)" />
        <rect x="138" y="40" width="32" height="5" rx="2.5" fill="rgba(196,125,255,0.48)" />
        <rect x="264" y="20" width="44" height="36" rx="8" fill="#13101b" stroke="rgba(74,222,128,0.45)" />
        <path d="M279 38L284 43L294 33" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg
      className={wide ? "campaign-preview-svg campaign-preview-wide" : "campaign-preview-svg"}
      viewBox="0 0 320 76"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M58 38C74 38 78 22 96 22H128M58 38C74 38 78 54 96 54H128M190 22H214C228 22 232 38 250 38H264M190 54H214C228 54 232 38 250 38H264"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.25"
      />
      <circle cx="58" cy="38" r="2.5" fill="#c47dff" />
      <circle cx="264" cy="38" r="2.5" fill="#4ade80" />
      <rect x="14" y="22" width="44" height="32" rx="7" fill="#13101b" stroke="rgba(196,125,255,0.5)" />
      <path d="M31 32L41 38L31 44V32Z" fill="#c47dff" />
      <rect x="128" y="8" width="62" height="26" rx="7" fill="#13101b" stroke="rgba(96,165,250,0.45)" />
      <rect x="139" y="18" width="40" height="5" rx="2.5" fill="rgba(96,165,250,0.72)" />
      <rect x="128" y="42" width="62" height="26" rx="7" fill="#13101b" stroke="rgba(74,222,128,0.45)" />
      <rect x="139" y="52" width="40" height="5" rx="2.5" fill="rgba(74,222,128,0.72)" />
      <rect x="264" y="22" width="42" height="32" rx="7" fill="#13101b" stroke="rgba(255,255,255,0.18)" />
      <circle cx="285" cy="38" r="5" stroke="#e9d5ff" strokeWidth="1.3" />
    </svg>
  );
}

interface DeliveryRingSvgProps {
  percent: number;
  tone: "accent" | "success" | "danger" | "info";
}

export function DeliveryRingSvg({ percent, tone }: DeliveryRingSvgProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    tone === "success"
      ? "#4ade80"
      : tone === "danger"
        ? "#f87171"
        : tone === "info"
          ? "#60a5fa"
          : "#c47dff";

  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <circle
        cx="19"
        cy="19"
        r={radius}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="3"
      />
      <circle
        cx="19"
        cy="19"
        r={radius}
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 19 19)"
      />
    </svg>
  );
}

interface OutcomeSegment {
  key: string;
  label: string;
  value: number;
  color: string;
}

interface OutcomeBarSvgProps {
  segments: OutcomeSegment[];
  total: number;
}

export function OutcomeBarSvg({ segments, total }: OutcomeBarSvgProps) {
  const safeTotal = Math.max(total, 1);
  let cursor = 0;

  return (
    <div className="outcome-bar-wrap">
      <svg
        className="outcome-bar-svg"
        viewBox="0 0 400 8"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="400" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
        {segments.map((segment) => {
          const width = (segment.value / safeTotal) * 400;
          const x = cursor;
          cursor += width;
          if (width <= 0) {
            return null;
          }
          return (
            <rect
              key={segment.key}
              x={x}
              y="0"
              width={Math.max(width, 4)}
              height="8"
              rx="4"
              fill={segment.color}
            />
          );
        })}
      </svg>

      <div className="outcome-bar-legend">
        {segments.map((segment) => (
          <span key={segment.key} className="outcome-legend-item">
            <span className={`outcome-legend-dot outcome-dot-${segment.key}`} />
            <span>
              {segment.label}: <strong>{segment.value}</strong>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ConnectorArrowSvg() {
  return (
    <svg
      className="cwf-svg-connector"
      width="38"
      height="24"
      viewBox="0 0 38 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 12C12 12 24 12 34 12"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <path
        d="M30 8L35 12L30 16"
        stroke="rgba(196,125,255,0.75)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ViewGridIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="9" y="2" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="2" y="9" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="9" y="9" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function ViewListIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 4H13.5M2.5 8H13.5M2.5 12H13.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}
