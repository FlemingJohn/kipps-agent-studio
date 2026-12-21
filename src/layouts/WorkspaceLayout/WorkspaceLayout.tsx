import { MessageBubbleIcon } from "../../icons/ui/GeneralIcons";
import type { WorkspaceLayoutProps } from "../../types/layouts";
import "./WorkspaceLayout.css";

export function WorkspaceLayout({
  sidebar,
  children,
  showHelperPopover,
  isFullBleed = false,
  onToggleHelp,
  onCloseHelp,
}: WorkspaceLayoutProps) {
  return (
    <div className="workspace-shell">
      {sidebar}

      <main className="workspace-main-frame">
        <div
          className={
            isFullBleed
              ? "workspace-scroll-region workspace-scroll-region-bleed"
              : "workspace-scroll-region"
          }
        >
          {children}
        </div>

        {showHelperPopover ? (
          <div className="workspace-help-popover">
            <div className="workspace-help-header">
              <span>Kipps Studio Quick Help</span>
              <button type="button" className="blueprint-close" onClick={onCloseHelp}>
                Close
              </button>
            </div>
            <p className="workspace-help-copy">
              Switch between Chat and Workflows in the sidebar, pick any template card, or run{" "}
              <code>kipps ui</code> in your terminal.
            </p>
          </div>
        ) : null}

        <button
          type="button"
          className="workspace-floating-chat"
          aria-label="Toggle studio help"
          onClick={onToggleHelp}
        >
          <MessageBubbleIcon />
        </button>
      </main>
    </div>
  );
}
