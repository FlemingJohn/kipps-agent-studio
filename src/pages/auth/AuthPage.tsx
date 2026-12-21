import { CenteredAuthLayout } from "../../layouts/CenteredAuthLayout/CenteredAuthLayout";
import type { AuthPageProps } from "../../types/auth";
import { AuthCard } from "./components/AuthCard/AuthCard";
import { useAuthFlow } from "./hooks/useAuthFlow";

export function AuthPage({ onCompleteAuth, onBackToLanding }: AuthPageProps) {
  const {
    isSignInMode,
    showEmailForm,
    emailInput,
    setEmailInput,
    toggleSignInMode,
    openEmailForm,
    handleEmailSubmit,
    handleProviderContinue,
  } = useAuthFlow(onCompleteAuth);

  return (
    <CenteredAuthLayout onBackToLanding={onBackToLanding}>
      <AuthCard
        isSignInMode={isSignInMode}
        showEmailForm={showEmailForm}
        emailInput={emailInput}
        onToggleSignInMode={toggleSignInMode}
        onOpenEmailForm={openEmailForm}
        onEmailChange={setEmailInput}
        onEmailSubmit={handleEmailSubmit}
        onProviderContinue={handleProviderContinue}
        onBackToLanding={onBackToLanding}
      />
    </CenteredAuthLayout>
  );
}
