import type { CenteredAuthLayoutProps } from "../../types/layouts";
import "./CenteredAuthLayout.css";

export function CenteredAuthLayout({ onBackToLanding, children }: CenteredAuthLayoutProps) {
  return (
    <div className="auth-page">
      <div className="auth-matrix-grid" aria-hidden="true">
        <span className="auth-matrix-cell auth-matrix-cell-one" />
        <span className="auth-matrix-cell auth-matrix-cell-two" />
        <span className="auth-matrix-cell auth-matrix-cell-three" />
      </div>

      <button type="button" className="auth-back-button" onClick={onBackToLanding}>
        Back to landing
      </button>

      <main className="auth-center-card">{children}</main>

      <footer className="auth-legal-footer">
        By signing up, you agree to our{" "}
        <a href="#terms" onClick={(event) => event.preventDefault()}>
          Terms
        </a>{" "}
        and{" "}
        <a href="#privacy" onClick={(event) => event.preventDefault()}>
          Privacy Policy
        </a>
        .
      </footer>
    </div>
  );
}
