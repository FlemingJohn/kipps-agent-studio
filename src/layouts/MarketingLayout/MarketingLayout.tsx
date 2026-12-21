import type { MarketingLayoutProps } from "../../types/layouts";
import "./MarketingLayout.css";

export function MarketingLayout({
  header,
  hero,
  trustedStrip,
  sections,
  modal,
}: MarketingLayoutProps) {
  return (
    <div className="studio-page">
      <div className="hero-stage">
        <div className="hero-dots-left" aria-hidden="true" />
        <div className="hero-dots-right" aria-hidden="true" />

        <div className="wireframe-card wireframe-card-left" aria-hidden="true">
          <div className="wireframe-header">
            <span className="wireframe-dot" />
          </div>
          <div className="wireframe-line wireframe-line-short" />
          <div className="wireframe-line wireframe-line-medium" />
          <div className="wireframe-line wireframe-line-last" />
          <div className="wireframe-connector-left" />
        </div>

        <div className="wireframe-card wireframe-card-bottom-left" aria-hidden="true">
          <div className="wireframe-header">
            <span className="wireframe-dot" />
          </div>
          <div className="wireframe-line wireframe-line-medium" />
          <div className="wireframe-line wireframe-line-short" />
          <div className="wireframe-line wireframe-line-last" />
        </div>

        <div className="wireframe-card wireframe-card-right" aria-hidden="true">
          <div className="wireframe-header">
            <span className="wireframe-dot" />
          </div>
          <div className="wireframe-line wireframe-line-medium" />
          <div className="wireframe-line wireframe-line-short" />
          <div className="wireframe-line wireframe-line-last" />
          <div className="wireframe-connector-right" />
        </div>

        {header}
        <main>{hero}</main>
        {trustedStrip}
      </div>

      {sections}
      {modal}
    </div>
  );
}
