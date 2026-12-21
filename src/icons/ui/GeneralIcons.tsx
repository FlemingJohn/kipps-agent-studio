import type {
  ChevronIconProps,
  PlatformMenuFeatureIconProps,
  PromptChipIconProps,
  SizedIconProps,
} from "../../types/icons";

export function ChevronDownIcon({
  isOpen,
  className = "nav-chevron",
}: ChevronIconProps) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      className={isOpen ? `${className} nav-chevron-open` : className}
      aria-hidden="true"
    >
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 13 }: SizedIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 14 }: SizedIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 12.5V3.5M4.5 7L8 3.5L11.5 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ size = 15 }: SizedIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7.2" cy="7.2" r="4.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M10.6 10.6L13.6 13.6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

export function MailOutlineIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3.2" width="12" height="9.6" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M2.6 4.2L8 8.4L13.4 4.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MessageBubbleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M2.5 3.2C2.5 2.5 3.1 2 3.8 2H12.2C12.9 2 13.5 2.5 13.5 3.2V10.4C13.5 11.1 12.9 11.6 12.2 11.6H6.2L3.3 14V11.6H3.8C3.1 11.6 2.5 11.1 2.5 10.4V3.2Z" />
    </svg>
  );
}

export function FilterBarsIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 4.5H13.5M4.5 8H11.5M6.5 11.5H9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function PromptChipIcon({ iconName }: PromptChipIconProps) {
  if (iconName === "plan") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="2" width="11" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.5 6H10.5M5.5 9H9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (iconName === "compare") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="4.5" cy="4" r="1.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="11.5" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M4.5 5.5V9.5C4.5 10.9 5.6 12 7 12H10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (iconName === "tests") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M6 2.5H10M7 2.5V6L3.8 12.2C3.4 13 4 13.8 4.8 13.8H11.2C12 13.8 12.6 13 12.2 12.2L9 6V2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13 6A5 5 0 0 0 4.5 4.2M3 10A5 5 0 0 0 11.5 11.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M13 2.8V6H9.8M3 13.2V10H6.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlatformMenuFeatureIcon({ name }: PlatformMenuFeatureIconProps) {
  if (name === "overview") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="9.2" y="2" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="2" y="9.2" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="9.2" y="9.2" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    );
  }

  if (name === "workflows") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2.5" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="10" y="9.5" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <path d="M6 4.5H8V11.5H10" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "context") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4 2.2H9.6L12.5 5.1V13.2C12.5 13.6 12.1 14 11.7 14H4C3.5 14 3.2 13.6 3.2 13.2V3C3.2 2.5 3.5 2.2 4 2.2Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path d="M5.5 7.5H10.2M5.5 10.2H9.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "sandbox") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 1.8L13.2 4.8V11.2L8 14.2L2.8 11.2V4.8L8 1.8Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M2.8 4.8L8 7.8L13.2 4.8M8 7.8V14.2" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  if (name === "runtime") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2L13.5 5L8 8L2.5 5L8 2Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M2.5 8L8 11L13.5 8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2.5 11L8 14L13.5 11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "governance") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2L13 4.2V8.2C13 11.3 10.7 13.4 8 14.2C5.3 13.4 3 11.3 3 8.2V4.2L8 2Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M5.8 8.2L7.3 9.7L10.3 6.6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13V9.5M6.5 13V7M10 13V5M13.5 13V3" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}
