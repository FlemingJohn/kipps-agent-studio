import {
  platformIntegrations,
  platformMenuItems,
} from "../../../../data/landing/navigationData";
import { IntegrationBrandMark } from "../../../../icons/brand/IntegrationIcons";
import {
  ArrowRightIcon,
  PlatformMenuFeatureIcon,
} from "../../../../icons/ui/GeneralIcons";
import type { PlatformMegaMenuProps } from "../../../../types/landing";
import { usePlatformMegaMenu } from "../../hooks/usePlatformMegaMenu";
import "./PlatformMegaMenu.css";

export function PlatformMegaMenu({ onSelectTarget }: PlatformMegaMenuProps) {
  const { activePreview, setHoveredItemId } = usePlatformMegaMenu();

  return (
    <div className="mega-menu-panel" role="menu">
      <div className="mega-menu-inner">
        <div className="mega-menu-platform">
          <div className="mega-menu-eyebrow">PLATFORM</div>
          <div className="mega-menu-platform-grid">
            {platformMenuItems.map((item) => {
              const isSelected = activePreview?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={isSelected ? "mega-platform-item mega-platform-item-active" : "mega-platform-item"}
                  onMouseEnter={() => setHoveredItemId(item.id)}
                  onClick={() => onSelectTarget(item.targetId)}
                >
                  <span className="mega-platform-icon">
                    <PlatformMenuFeatureIcon name={item.icon} />
                  </span>
                  <span className="mega-platform-copy">
                    <span className="mega-platform-title">{item.title}</span>
                    <span className="mega-platform-description">{item.description}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mega-menu-divider" aria-hidden="true" />

        <div className="mega-menu-integrations">
          <div className="mega-menu-eyebrow">INTEGRATIONS</div>
          <div className="mega-integrations-grid">
            {platformIntegrations.map((integration) => (
              <button
                key={integration.id}
                type="button"
                className="mega-integration-item"
                onClick={() => onSelectTarget(integration.targetId)}
              >
                <IntegrationBrandMark brand={integration.id} />
                <span>{integration.name}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="mega-all-integrations"
            onClick={() => onSelectTarget("platform")}
          >
            <span>All integrations</span>
            <ArrowRightIcon />
          </button>
        </div>

        {activePreview ? (
          <div className="mega-preview-card">
            <div className="mega-preview-stage" aria-hidden="true">
              <div className="mega-mini-node">
                <div className="mega-mini-node-top">Agent</div>
                <div className="mega-mini-node-name">Service Agent</div>
                <div className="mega-mini-node-sub">Builds the reply flow</div>
                <div className="mega-mini-node-meta">
                  <span>Model</span>
                  <span>Gemini 3.7</span>
                </div>
              </div>
              <span className="mega-mini-line" />
              <div className="mega-mini-node">
                <div className="mega-mini-node-top">Agent</div>
                <div className="mega-mini-node-name">QA Guard</div>
                <div className="mega-mini-node-sub">Traces &amp; doctor scan</div>
                <div className="mega-mini-node-meta">
                  <span>Checks</span>
                  <span>High</span>
                </div>
              </div>
            </div>

            <div className="mega-preview-footer">
              <h4 className="mega-preview-title">{activePreview.title}</h4>
              <p className="mega-preview-description">{activePreview.description}</p>
              <button
                type="button"
                className="mega-explore-button"
                onClick={() => onSelectTarget(activePreview.targetId)}
              >
                <span>Explore</span>
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
