import {
  chatNavItems,
  workflowNavItems,
} from "../../../../data/workspace/composerData";
import { KippsMark } from "../../../../icons/brand/KippsMark";
import { FilterBarsIcon, SearchIcon } from "../../../../icons/ui/GeneralIcons";
import {
  ChatModeIcon,
  FooterUtilityIcon,
  SidebarCollapseIcon,
  SidebarNavIcon,
} from "../../../../icons/workspace/WorkspaceIcons";
import type { WorkspaceSidebarProps } from "../../../../types/workspace";
import "./WorkspaceSidebar.css";

export function WorkspaceSidebar({
  mode,
  activeNavId,
  userName,
  isCollapsed,
  recentItems,
  onSwitchMode,
  onSelectNav,
  onSelectRecent,
  onToggleCollapse,
  onTriggerSearch,
  onSignOut,
}: WorkspaceSidebarProps) {
  const navItems = mode === "chat" ? chatNavItems : workflowNavItems;
  const visibleRecents = recentItems.filter((item) => item.mode === mode);
  const avatarInitial = userName.trim().slice(0, 1).toUpperCase() || "F";

  return (
    <aside className={isCollapsed ? "workspace-sidebar workspace-sidebar-collapsed" : "workspace-sidebar"}>
      <div className="sidebar-top-bar">
        <button
          type="button"
          className="sidebar-brand-button"
          title={isCollapsed ? "Return to sign in" : undefined}
          onClick={onSignOut}
        >
          <KippsMark />
          {!isCollapsed ? <span>kipps</span> : null}
        </button>
        <div className="sidebar-top-icons">
          <button
            type="button"
            className="sidebar-icon-button"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggleCollapse}
          >
            <SidebarCollapseIcon />
          </button>
          <button
            type="button"
            className="sidebar-icon-button"
            title="Search templates"
            onClick={onTriggerSearch}
          >
            <SearchIcon size={16} />
          </button>
        </div>
      </div>

      <div className="sidebar-mode-switch" role="tablist" aria-label="Workspace mode">
        <button
          type="button"
          role="tab"
          title="Chat mode"
          aria-selected={mode === "chat"}
          className={mode === "chat" ? "sidebar-mode-tab sidebar-mode-tab-active" : "sidebar-mode-tab"}
          onClick={() => onSwitchMode("chat")}
        >
          {isCollapsed ? <ChatModeIcon /> : "Chat"}
        </button>
        <button
          type="button"
          role="tab"
          title="Workflows mode"
          aria-selected={mode === "workflows"}
          className={mode === "workflows" ? "sidebar-mode-tab sidebar-mode-tab-active" : "sidebar-mode-tab"}
          onClick={() => onSwitchMode("workflows")}
        >
          {isCollapsed ? <SidebarNavIcon id="templates" /> : "Workflows"}
        </button>
      </div>

      <nav className="sidebar-nav-list" aria-label="Studio navigation">
        {navItems.map((item) => {
          const isActive = activeNavId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              title={item.label}
              className={isActive ? "sidebar-nav-item sidebar-nav-item-active" : "sidebar-nav-item"}
              onClick={() => onSelectNav(item.id)}
            >
              <SidebarNavIcon id={item.id} />
              {!isCollapsed ? <span>{item.label}</span> : null}
            </button>
          );
        })}
      </nav>

      {!isCollapsed ? (
        <div className="sidebar-recents">
          <div className="sidebar-recents-header">
            <span>RECENTS ⌄</span>
            <FilterBarsIcon />
          </div>

          {visibleRecents.length === 0 ? (
            <p className="sidebar-recents-empty">{mode === "chat" ? "No chats yet" : "No runs yet"}</p>
          ) : (
            <div className="sidebar-recents-list">
              {visibleRecents.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="sidebar-recent-row"
                  onClick={() => onSelectRecent(item)}
                >
                  <span className="sidebar-recent-title">{item.title}</span>
                  <span className="sidebar-recent-meta">{item.subtitle}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="sidebar-rail-spacer" />
      )}

      <div className="sidebar-footer">
        <button
          type="button"
          title="Get started"
          className="sidebar-footer-item"
          onClick={() => onSelectNav("get-started")}
        >
          <span className="sidebar-footer-left">
            <FooterUtilityIcon kind="started" />
            {!isCollapsed ? <span>Get started</span> : null}
          </span>
          {!isCollapsed ? <span className="sidebar-progress-ring" aria-hidden="true" /> : null}
        </button>

        <button
          type="button"
          title="Download CLI"
          className="sidebar-footer-item"
          onClick={() => onSelectNav("download-cli")}
        >
          <span className="sidebar-footer-left">
            <FooterUtilityIcon kind="cli" />
            {!isCollapsed ? <span>Download CLI</span> : null}
          </span>
          <span className="sidebar-accent-dot" aria-hidden="true" />
        </button>

        <button
          type="button"
          title="Help and support"
          className="sidebar-footer-item"
          onClick={() => onSelectNav("help")}
        >
          <span className="sidebar-footer-left">
            <FooterUtilityIcon kind="help" />
            {!isCollapsed ? <span>Help and support</span> : null}
          </span>
        </button>

        <button type="button" className="sidebar-profile-row" onClick={onSignOut} title="Return to sign in">
          <span className="sidebar-avatar">{avatarInitial}</span>
          {!isCollapsed ? (
            <span className="sidebar-profile-copy">
              <span className="sidebar-profile-name">{userName}</span>
              <span className="sidebar-profile-plan">Free plan</span>
            </span>
          ) : null}
        </button>
      </div>
    </aside>
  );
}
