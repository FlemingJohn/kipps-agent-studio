import { useState } from "react";
import type { AppScreen, ModalMode } from "../types/common";

export function useAppNavigation() {
  const [activeScreen, setActiveScreen] = useState<AppScreen>("landing");
  const [userName, setUserName] = useState("Fleming John");
  const [showDemoModal, setShowDemoModal] = useState(false);

  function handleOpenAction(mode: ModalMode): void {
    if (mode === "start") {
      setShowDemoModal(false);
      setActiveScreen("auth");
      return;
    }
    setShowDemoModal(true);
  }

  function handleCompleteAuth(name: string): void {
    setUserName(name);
    setActiveScreen("workspace");
  }

  function handleSignOut(): void {
    setActiveScreen("auth");
  }

  function handleBackToLanding(): void {
    setActiveScreen("landing");
  }

  function handleCloseDemoModal(): void {
    setShowDemoModal(false);
  }

  return {
    activeScreen,
    userName,
    showDemoModal,
    handleOpenAction,
    handleCompleteAuth,
    handleSignOut,
    handleBackToLanding,
    handleCloseDemoModal,
  };
}
