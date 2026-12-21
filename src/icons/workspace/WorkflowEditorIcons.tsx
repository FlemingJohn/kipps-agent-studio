import type { EditorCategoryIconProps } from "../../types/icons";

export function ArrowLeftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M12.5 8H3.5M7 4.5L3.5 8L7 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PencilEditIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M11.2 2.8L13.2 4.8L5.6 12.4L3 13L3.6 10.4L11.2 2.8Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AlertTriangleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 2.4L14 13H2L8 2.4Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M8 6.4V9.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="11.3" r="0.65" fill="currentColor" />
    </svg>
  );
}

export function UndoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5.2 4.8L2.6 7.4L5.2 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.8 7.4H9.6C11.6 7.4 13.2 8.8 13.2 10.6C13.2 12 12.2 13 10.8 13H8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function RedoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10.8 4.8L13.4 7.4L10.8 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.2 7.4H6.4C4.4 7.4 2.8 8.8 2.8 10.6C2.8 12 3.8 13 5.2 13H7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function PointerToolIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 2.8L12.4 7.8L8.4 9.1L6.6 13L4 2.8Z" fill="currentColor" />
    </svg>
  );
}

export function HandToolIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5.5 7.5V4.2C5.5 3.7 5.9 3.3 6.4 3.3C6.9 3.3 7.3 3.7 7.3 4.2V7.2M7.3 6.8V3.2C7.3 2.7 7.7 2.3 8.2 2.3C8.7 2.3 9.1 2.7 9.1 3.2V7.2M9.1 7.2V4.1C9.1 3.6 9.5 3.2 10 3.2C10.5 3.2 10.9 3.6 10.9 4.1V7.6M10.9 7.6V5.6C10.9 5.1 11.3 4.7 11.8 4.7C12.3 4.7 12.7 5.1 12.7 5.6V10.1C12.7 12.1 11.1 13.7 9.1 13.7H7.6C6.1 13.7 4.9 12.7 4.4 11.3L3.4 8.6C3.2 8.1 3.5 7.6 4 7.4C4.5 7.2 5.1 7.5 5.3 8L5.5 8.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EditorCategoryIcon({ kind }: EditorCategoryIconProps) {
  if (kind === "trigger") {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2.5" width="12" height="11" rx="2.5" stroke="#60a5fa" strokeWidth="1.3" />
        <path d="M6.5 5.6L10.5 8L6.5 10.4V5.6Z" fill="#60a5fa" />
      </svg>
    );
  }

  if (kind === "action") {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="#4ade80" strokeWidth="1.3" />
        <path d="M5.6 8.2L7.3 9.9L10.6 6.5" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "condition") {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" stroke="#f472b6" strokeWidth="1.3" />
        <path d="M5.5 5.5L8 8M10.5 5.5L8 8M8 8V11.2" stroke="#f472b6" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.5" y="4" width="11" height="9" rx="2.5" stroke="#c47dff" strokeWidth="1.3" />
      <path d="M8 1.8V4" stroke="#c47dff" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="6" cy="8.2" r="0.9" fill="#c47dff" />
      <circle cx="10" cy="8.2" r="0.9" fill="#c47dff" />
    </svg>
  );
}

export function EditorNodeBadgeIcon({ kind }: EditorCategoryIconProps) {
  if (kind === "trigger") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5.2 3.8L12 8L5.2 12.2V3.8Z" fill="#e2e8f0" />
      </svg>
    );
  }

  if (kind === "action") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5" stroke="#e2e8f0" strokeWidth="1.25" />
        <path d="M8 5.2V8.2M6.4 9.6H9.6" stroke="#e2e8f0" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "condition") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5.5 5L8 7.5M10.5 5L8 7.5M8 7.5V11.5" stroke="#e2e8f0" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5.2 5L2.6 8L5.2 11" stroke="#cbd5e1" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.8 5L13.4 8L10.8 11" stroke="#cbd5e1" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 4.2L7 11.8" stroke="#cbd5e1" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
