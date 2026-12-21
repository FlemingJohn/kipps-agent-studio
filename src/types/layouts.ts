import type { ReactNode } from "react";

export interface MarketingLayoutProps {
  header: ReactNode;
  hero: ReactNode;
  trustedStrip: ReactNode;
  sections: ReactNode;
  modal?: ReactNode;
}

export interface CenteredAuthLayoutProps {
  onBackToLanding: () => void;
  children: ReactNode;
}

export interface WorkspaceLayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
  showHelperPopover: boolean;
  isFullBleed?: boolean;
  onToggleHelp: () => void;
  onCloseHelp: () => void;
}
