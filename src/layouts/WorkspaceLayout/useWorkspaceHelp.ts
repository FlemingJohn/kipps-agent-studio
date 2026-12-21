import { useState } from "react";

export function useWorkspaceHelp() {
  const [showHelperPopover, setShowHelperPopover] = useState(false);

  function openHelp(): void {
    setShowHelperPopover(true);
  }

  function closeHelp(): void {
    setShowHelperPopover(false);
  }

  function toggleHelp(): void {
    setShowHelperPopover((current) => !current);
  }

  return {
    showHelperPopover,
    openHelp,
    closeHelp,
    toggleHelp,
  };
}
