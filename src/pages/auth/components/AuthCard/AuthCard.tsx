import { GitHubIcon, GoogleIcon } from "../../../../icons/brand/IntegrationIcons";
import { KippsMark } from "../../../../icons/brand/KippsMark";
import { MailOutlineIcon } from "../../../../icons/ui/GeneralIcons";
import type { AuthCardProps } from "../../../../types/auth";
import "./AuthCard.css";

export function AuthCard({
  isSignInMode,
  showEmailForm,
  emailInput,
  onToggleSignInMode,
  onOpenEmailForm,
  onEmailChange,
  onEmailSubmit,
  onProviderContinue,
  onBackToLanding,
}: AuthCardProps) {
  return (
    <>
      <button type="button" className="auth-brand-button" onClick={onBackToLanding}>
        <KippsMark />
        <span>kipps</span>
      </button>

      <h1 className="auth-heading">{isSignInMode ? "Sign in to kipps" : "Create your account"}</h1>
      <p className="auth-subheading">Use GitHub, Google or any email.</p>

      <div className="auth-actions">
        <button type="button" className="auth-provider-button" onClick={onProviderContinue}>
          <GitHubIcon size={16} />
          <span>Continue with GitHub</span>
        </button>

        <button type="button" className="auth-provider-button" onClick={onProviderContinue}>
          <GoogleIcon size={15} />
          <span>Continue with Google</span>
        </button>

        <div className="auth-or-row">
          <span className="auth-or-line" />
          <span className="auth-or-text">or</span>
          <span className="auth-or-line" />
        </div>

        {showEmailForm ? (
          <form className="auth-email-form" onSubmit={onEmailSubmit}>
            <input
              type="email"
              required
              autoFocus
              className="auth-email-input"
              placeholder="you@company.com"
              value={emailInput}
              onChange={(event) => onEmailChange(event.target.value)}
            />
            <button type="submit" className="button-solid-white auth-email-submit">
              {isSignInMode ? "Sign in with email" : "Continue with email"}
            </button>
          </form>
        ) : (
          <button type="button" className="auth-provider-button" onClick={onOpenEmailForm}>
            <MailOutlineIcon />
            <span>Continue with email</span>
          </button>
        )}
      </div>

      <p className="auth-switch-copy">
        {isSignInMode ? "Don't have an account? " : "Already have an account? "}
        <button type="button" className="auth-switch-link" onClick={onToggleSignInMode}>
          {isSignInMode ? "Create account" : "Sign in"}
        </button>
      </p>
    </>
  );
}
