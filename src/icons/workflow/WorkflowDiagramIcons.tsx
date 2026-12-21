import type {
  WorkflowBadgeIconProps,
  WorkflowCategoryIconProps,
} from "../../types/icons";

export function WorkflowCategoryIcon({ tone }: WorkflowCategoryIconProps) {
  if (tone === "trigger") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2.5" width="12" height="11" rx="2.5" stroke="#60a5fa" strokeWidth="1.3" />
        <path d="M6.5 5.6L10.5 8L6.5 10.4V5.6Z" fill="#60a5fa" />
      </svg>
    );
  }

  if (tone === "agent") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="4" width="11" height="9" rx="2.5" stroke="#c47dff" strokeWidth="1.3" />
        <path d="M8 1.8V4" stroke="#c47dff" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="6" cy="8.2" r="0.9" fill="#c47dff" />
        <circle cx="10" cy="8.2" r="0.9" fill="#c47dff" />
      </svg>
    );
  }

  if (tone === "condition") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" stroke="#f472b6" strokeWidth="1.3" />
        <path d="M5.5 5.5L8 8M10.5 5.5L8 8M8 8V11.2" stroke="#f472b6" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke="#4ade80" strokeWidth="1.3" />
      <path d="M5.6 8.2L7.3 9.9L10.6 6.5" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WorkflowBadgeIcon({ nodeId }: WorkflowBadgeIconProps) {
  if (nodeId === "trigger-manual") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5.2 3.8L12 8L5.2 12.2V3.8Z" fill="#e2e8f0" />
      </svg>
    );
  }

  if (nodeId === "agent-builder") {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5.2 5L2.4 8L5.2 11" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.8 5L13.6 8L10.8 11" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 4.2L7 11.8" stroke="#cbd5e1" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (nodeId === "agent-qa") {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M11.6 3.2L12.8 4.4L6.2 11L3.6 11.6L4.2 9L10.8 2.4L11.6 3.2Z"
          stroke="#cbd5e1"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M3 13.5H13" stroke="#cbd5e1" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (nodeId === "condition-check") {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4 3.5H12C12.8 3.5 13.5 4.2 13.5 5V9.2C13.5 11.4 10.6 12.9 8 13.6C5.4 12.9 2.5 11.4 2.5 9.2V5C2.5 4.2 3.2 3.5 4 3.5Z"
          stroke="#cbd5e1"
          strokeWidth="1.25"
        />
        <path d="M6 6.5L8 8.3M10 6.5L8 8.3M8 8.3V10.8" stroke="#cbd5e1" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke="#e2e8f0" strokeWidth="1.3" />
      <circle cx="6.2" cy="6.6" r="1" fill="#e2e8f0" />
      <circle cx="9.8" cy="9.6" r="1" fill="#e2e8f0" />
      <path d="M6.2 7.6V9.2C6.2 9.4 6.4 9.6 6.6 9.6H8.8" stroke="#e2e8f0" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ModelSparkleIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.5V14.5M1.5 8H14.5M3.4 3.4L12.6 12.6M12.6 3.4L3.4 12.6" stroke="#c47dff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function RetryLoopIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M12.8 6.4A5 5 0 1 0 12.4 10.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d="M10.5 6.4H13V3.9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
