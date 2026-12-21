import { useAppNavigation } from "./hooks/useAppNavigation";
import { AuthPage } from "./pages/auth/AuthPage";
import { LandingPage } from "./pages/landing/LandingPage";
import { WorkspacePage } from "./pages/workspace/WorkspacePage";

export function App() {
  const {
    activeScreen,
    userName,
    showDemoModal,
    handleOpenAction,
    handleCompleteAuth,
    handleSignOut,
    handleBackToLanding,
    handleCloseDemoModal,
  } = useAppNavigation();

  if (activeScreen === "auth") {
    return (
      <AuthPage
        onCompleteAuth={handleCompleteAuth}
        onBackToLanding={handleBackToLanding}
      />
    );
  }

  if (activeScreen === "workspace") {
    return (
      <WorkspacePage
        userName={userName}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <LandingPage
      showDemoModal={showDemoModal}
      onOpenAction={handleOpenAction}
      onCloseDemoModal={handleCloseDemoModal}
    />
  );
}
