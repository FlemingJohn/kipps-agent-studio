import type { CampaignNodeGroup, CampaignNodeKind } from "../../types/campaigns";

interface CampaignNodeIconProps {
  kind: CampaignNodeKind;
  group?: CampaignNodeGroup;
  size?: number;
}

export function CampaignNodeIcon({ kind, size = 14 }: CampaignNodeIconProps) {
  if (kind === "api-webhook") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M2.6 8H13.4M8 2.6C9.7 4.4 9.7 11.6 8 13.4M8 2.6C6.3 4.4 6.3 11.6 8 13.4" stroke="currentColor" strokeWidth="1.15" />
      </svg>
    );
  }

  if (kind === "google-sheet-trigger" || kind === "writeback-sheet") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.25" />
        <path d="M2.5 6.2H13.5M6.5 6.2V13.5M2.5 9.8H13.5" stroke="currentColor" strokeWidth="1.15" />
      </svg>
    );
  }

  if (kind === "contact-trigger") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="5.6" r="2.5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M3.2 13.2C3.8 10.6 5.6 9.5 8 9.5C10.4 9.5 12.2 10.6 12.8 13.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "incoming-call-trigger" || kind === "phone-call") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4.2 2.8H6.4L7.4 5.8L5.8 6.9C6.6 8.5 7.5 9.4 9.1 10.2L10.2 8.6L13.2 9.6V11.8C13.2 12.6 12.6 13.2 11.8 13.2C6.8 13.2 2.8 9.2 2.8 4.2C2.8 3.4 3.4 2.8 4.2 2.8Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === "whatsapp-end-trigger" || kind === "whatsapp-template") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.4C4.9 2.4 2.5 4.7 2.5 7.5C2.5 8.8 3 10 3.9 10.9L3.2 13.4L5.8 12.6C6.5 12.8 7.2 12.9 8 12.9C11.1 12.9 13.5 10.6 13.5 7.6C13.5 4.7 11.1 2.4 8 2.4Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M5.8 7.6H10.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "whatsapp-notification") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.3C5.8 2.3 4.2 4 4.2 6.2V9.3L2.8 11.2H13.2L11.8 9.3V6.2C11.8 4 10.2 2.3 8 2.3Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M6.6 12.6C6.9 13.3 7.4 13.7 8 13.7C8.6 13.7 9.1 13.3 9.4 12.6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "lead-qualification") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 12.5V8.5M8 12.5V4M13 12.5V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "update-variable") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 3.5H10.5M3 8H8.5M3 12.5H6.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M11.6 7.8L13.2 9.4L10.2 12.4H8.6V10.8L11.6 7.8Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "router") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="4" cy="4.2" r="1.4" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="12" cy="4.2" r="1.4" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="8" cy="12" r="1.4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 5.3L7.2 10.6M11 5.3L8.8 10.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="4.2" cy="11.2" r="1.8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11.8" cy="11.2" r="1.8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="4.2" r="1.8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5.5 9.8L7.2 5.9M10.5 9.8L8.8 5.9M6 11.2H10" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

export function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 4.2H13M6.2 4.2V2.6H9.8V4.2M4.4 4.2L5 13.2H11L11.6 4.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckCircleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5.5 8.1L7.2 9.8L10.7 6.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 4.8V8.2L10.3 9.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.6V10M5.2 7.4L8 10.2L10.8 7.4M3 13H13" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.4" y="5.4" width="7.8" height="7.8" rx="1.6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3.4 10.2V3.6C3.4 3 3.9 2.5 4.5 2.5H10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function MoreDotsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="3.8" r="1.1" fill="currentColor" />
      <circle cx="8" cy="8" r="1.1" fill="currentColor" />
      <circle cx="8" cy="12.2" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function CampaignsModeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.6 8.8L12.6 4.2V11.8L2.6 8.8Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M4.6 9.5L5.4 12.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
