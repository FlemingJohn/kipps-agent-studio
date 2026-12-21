import type {
  IntegrationBrandMarkProps,
  SizedIconProps,
} from "../../types/icons";

export function GitHubIcon({ size = 15 }: SizedIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.46-.15.46-.33v-1.26c-1.88.41-2.28-.8-2.28-.8-.31-.78-.75-.99-.75-.99-.62-.42.05-.41.05-.41.68.05 1.04.7 1.04.7.61 1.04 1.6.74 1.99.57.06-.44.24-.74.43-.91-1.5-.17-3.08-.75-3.08-3.34 0-.74.26-1.34.7-1.82-.07-.17-.3-.86.07-1.8 0 0 .57-.18 1.87.69a6.47 6.47 0 0 1 3.4 0c1.3-.87 1.87-.69 1.87-.69.37.94.14 1.63.07 1.8.43.48.7 1.08.7 1.82 0 2.6-1.58 3.17-3.09 3.33.24.21.46.62.46 1.25v1.86c0 .18.12.4.47.33A6.8 6.8 0 0 0 8 1.2Z" />
    </svg>
  );
}

export function GoogleIcon({ size = 15 }: SizedIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M16.92 9.2c0-.57-.05-1.12-.15-1.65H9v3.12h4.44a3.8 3.8 0 0 1-1.65 2.49v2.07h2.67c1.56-1.44 2.46-3.56 2.46-6.03Z"
        fill="#4285F4"
      />
      <path
        d="M9 17.25c2.22 0 4.09-.74 5.45-2l-2.67-2.07c-.74.5-1.69.79-2.78.79-2.14 0-3.96-1.45-4.61-3.39H1.63v2.13A8.24 8.24 0 0 0 9 17.25Z"
        fill="#34A853"
      />
      <path
        d="M4.39 10.58A4.96 4.96 0 0 1 4.13 9c0-.55.1-1.08.26-1.58V5.29H1.63A8.24 8.24 0 0 0 .75 9c0 1.33.32 2.59.88 3.71l2.76-2.13Z"
        fill="#FBBC05"
      />
      <path
        d="M9 4.03c1.21 0 2.3.42 3.15 1.23l2.36-2.36C13.08 1.56 11.21.75 9 .75A8.24 8.24 0 0 0 1.63 5.29l2.76 2.13C5.04 5.48 6.86 4.03 9 4.03Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function IntegrationBrandMark({
  brand,
  size = 15,
}: IntegrationBrandMarkProps) {
  if (brand === "github") {
    return <GitHubIcon size={size} />;
  }

  if (brand === "whatsapp") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.6" stroke="#22c55e" strokeWidth="1.35" />
        <path
          d="M6 5.6C6 5.4 6.2 5.2 6.4 5.2H7L7.5 6.4L7 7C7.3 7.7 8.3 8.7 9 9L9.6 8.5L10.8 9V9.6C10.8 10 10.4 10.3 9.9 10.3C7.7 10.3 5.7 8.3 5.7 6.1C5.7 5.9 5.8 5.7 6 5.6Z"
          fill="#22c55e"
        />
      </svg>
    );
  }

  if (brand === "voice") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 8V8M5.5 5.5V10.5M8 3.2V12.8M10.5 5.5V10.5M13 7V9" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (brand === "shopify") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4.2 5L11.8 5L12.6 13.5H3.4L4.2 5Z" stroke="#4ade80" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M6.2 5V4.1C6.2 3.1 7 2.4 8 2.4C9 2.4 9.8 3.1 9.8 4.1V5" stroke="#4ade80" strokeWidth="1.3" />
      </svg>
    );
  }

  if (brand === "aws") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 10.6C6.2 12.7 10.1 12.7 13 10.6" stroke="#f59e0b" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M11.6 10.2L13.4 10.4L12.8 12.1" stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 7.8L5.2 4.5L6.4 7.8M8 4.5V7.8M10.2 7.8L11.6 4.5L13 7.8" stroke="#e2e8f0" strokeWidth="1.15" strokeLinecap="round" />
      </svg>
    );
  }

  if (brand === "gcp") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5.2 11.8H11.4C12.7 11.8 13.8 10.8 13.8 9.5C13.8 8.3 12.9 7.3 11.7 7.2C11.3 5.2 9.6 3.8 7.6 3.8C5.4 3.8 3.6 5.5 3.6 7.7C2.7 8 2.2 8.8 2.2 9.8C2.2 10.9 3.1 11.8 4.2 11.8H5.2Z" stroke="#60a5fa" strokeWidth="1.3" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 10.5L6.2 4.5L8 8.2L9.8 4.5L13 10.5" stroke="#c47dff" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
