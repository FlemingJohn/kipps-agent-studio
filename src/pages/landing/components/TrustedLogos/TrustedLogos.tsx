import { trustedCompanies } from "../../../../data/landing/heroData";
import "./TrustedLogos.css";

export function TrustedLogos() {
  return (
    <div className="trusted-strip">
      <p className="trusted-label">TRUSTED BY ENGINEERING TEAMS AT</p>
      <div className="trusted-logos">
        {trustedCompanies.map((company, index) => (
          <span
            key={company.id}
            className={index === 1 || index === 4 ? "trusted-logo-item trusted-logo-muted" : "trusted-logo-item"}
          >
            {company.name}
          </span>
        ))}
      </div>
    </div>
  );
}
