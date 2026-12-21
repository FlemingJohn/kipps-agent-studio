import { useState } from "react";

export function useWorkflowHighlight() {
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);

  function focusNode(nodeId: string): void {
    setFocusedNodeId(nodeId);
  }

  function clearFocus(): void {
    setFocusedNodeId(null);
  }

  return {
    focusedNodeId,
    focusNode,
    clearFocus,
  };
}
