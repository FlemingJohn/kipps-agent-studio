import type {
  FooterUtilityIconProps,
  RecommendedCardIconProps,
  SidebarNavIconProps,
  StarterPromptIconProps,
} from "../../types/icons";

export function SidebarCollapseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2.5" width="12" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M6.2 2.5V13.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ChatModeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 2.4C4.7 2.4 2.2 4.7 2.2 7.6C2.2 9 2.8 10.3 3.9 11.2L3.2 13.4L5.6 12.4C6.4 12.7 7.2 12.8 8 12.8C11.3 12.8 13.8 10.5 13.8 7.6C13.8 4.7 11.3 2.4 8 2.4Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M5.8 7H10.2M5.8 9H8.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function SidebarNavIcon({ id }: SidebarNavIconProps) {
  if (id === "new-chat") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M11.6 2.8L13.2 4.4L6.4 11.2L3.5 11.9L4.2 9L11.6 2.8Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "new-workflow") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 5.4V10.6M5.4 8H10.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "campaigns") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2.6 8.8L12.6 4.2V11.8L2.6 8.8Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M4.6 9.5L5.4 12.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "templates") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="4.5" cy="4.5" r="1.7" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="11.5" cy="11.5" r="1.7" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M6.2 4.5H9.2C10.5 4.5 11.2 5.4 10.2 6.4L5.8 9.6C4.8 10.6 5.5 11.5 6.8 11.5H9.8"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "create-app") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2.2L13 5V11L8 13.8L3 11V5L8 2.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M3 5L8 7.8L13 5M8 7.8V13.8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  if (id === "projects") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.2 4.2C2.2 3.6 2.6 3.2 3.2 3.2H6.2L7.6 4.8H12.8C13.4 4.8 13.8 5.2 13.8 5.8V11.8C13.8 12.4 13.4 12.8 12.8 12.8H3.2C2.6 12.8 2.2 12.4 2.2 11.8V4.2Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    );
  }

  if (id === "integrations") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.4" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 5.2V8.2M6.4 9.6H9.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "agents") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="3" y="4.5" width="10" height="8" rx="2.4" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 2.2V4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="6.2" cy="8.5" r="0.9" fill="currentColor" />
        <circle cx="9.8" cy="8.5" r="0.9" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.5" y="3" width="11" height="4.2" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="2.5" y="8.8" width="11" height="4.2" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function FooterUtilityIcon({ kind }: FooterUtilityIconProps) {
  if (kind === "started") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.2C5.7 2.2 4 4 4 6.2C4 7.7 4.9 9 6 9.8V11.2H10V9.8C11.1 9 12 7.7 12 6.2C12 4 10.3 2.2 8 2.2Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path d="M6.4 13.2H9.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "cli") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2.5V9.8M5.4 7.4L8 10L10.6 7.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 12.8H13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M6.6 6.4A1.5 1.5 0 1 1 8.8 7.8C8.2 8.1 8 8.5 8 9.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="11.3" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function StarterPromptIcon({ icon }: StarterPromptIconProps) {
  if (icon === "agent") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="3" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5.5 6.2H10.5M5.5 9.2H8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === "plan") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.8" width="11" height="10.4" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5.5 6H10.5M5.5 8.5H10.5M5.5 11H8.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === "audit") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4.5 12.5L11.5 5.5M9.5 3.5L12.5 6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="5" cy="5" r="1.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.5L11.5 7H4.5L8 2.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M6 7V12.5H10V7" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function RecommendedCardIcon({ icon }: RecommendedCardIconProps) {
  if (icon === "code") {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5.5 5.2L2.8 8L5.5 10.8M10.5 5.2L13.2 8L10.5 10.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (icon === "file") {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 2.5H9.5L12.5 5.5V13.5H4V2.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M6.2 8H10.2M6.2 10.5H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9.8 6.2L6.8 7.2L6.2 9.8L9.2 8.8L9.8 6.2Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export function WorkflowNodeBadgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.2" y="2.8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="9.8" y="9.2" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6.2 4.8H8V11.2H9.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
