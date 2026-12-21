import { platformFeatures } from "../../../../data/landing/heroData";
import type { PlatformSectionProps } from "../../../../types/landing";
import "./PlatformSection.css";

export function PlatformSection({ onOpenModal }: PlatformSectionProps) {
  return (
    <>
      <section className="studio-section" id="platform">
        <span className="section-eyebrow">
          <span className="kipps-dot" aria-hidden="true" />
          AGENT STUDIO PLATFORM
        </span>
        <h2 className="section-heading">Build, diff, and run every agent in code.</h2>

        <div className="feature-grid">
          {platformFeatures.map((feature) => (
            <article key={feature.id} className="feature-card">
              <div>
                <div className="feature-card-eyebrow">{feature.eyebrow}</div>
                <h3 className="feature-card-title">{feature.title}</h3>
                <p className="feature-card-description">{feature.description}</p>
              </div>
              <code className="feature-command">{feature.commandSnippet}</code>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-section" id="pricing">
        <div className="pricing-band">
          <div>
            <h2 className="pricing-title">Start building your first agent in minutes.</h2>
            <p className="pricing-subtitle">
              Connect your WhatsApp number, apply your YAML workspace, and watch traces stream live.
            </p>
          </div>
          <div className="nav-actions">
            <button type="button" className="button-glass" onClick={() => onOpenModal("demo")}>
              Book a demo
            </button>
            <button type="button" className="button-solid-white" onClick={() => onOpenModal("start")}>
              Start free
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
