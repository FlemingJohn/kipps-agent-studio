import { useMemo, useRef, useState, type MouseEvent } from "react";
import { createWorkflowFromTemplate } from "../../../../data/workspace/campaignsData";
import type {
  CampaignChecklistItem,
  CampaignNodeConfig,
  CampaignNodeGroup,
  CampaignPaletteItem,
  CampaignUndoSnapshot,
  CampaignWorkflowNode,
} from "../../../../types/campaigns";

const zoomLevels = [60, 75, 85, 100] as const;

export function useCampaignWorkflow(
  initialNodes: CampaignWorkflowNode[],
  onSaveNodes: (nodes: CampaignWorkflowNode[]) => void,
) {
  const [nodes, setNodes] = useState<CampaignWorkflowNode[]>(initialNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
    initialNodes[1]?.id ?? initialNodes[0]?.id ?? null,
  );
  const [expandedGroup, setExpandedGroup] = useState<CampaignNodeGroup | null>("triggers");
  const [isPaletteCollapsed, setIsPaletteCollapsed] = useState(false);
  const [activeTool, setActiveTool] = useState<"select" | "pan">("select");
  const [zoomIndex, setZoomIndex] = useState(2);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [undoStack, setUndoStack] = useState<CampaignUndoSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<CampaignUndoSnapshot[]>([]);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const panOriginRef = useRef<{
    x: number;
    y: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  );

  const checklistItems = useMemo<CampaignChecklistItem[]>(() => {
    const triggerCount = nodes.filter((node) => node.group === "triggers").length;
    const outboundCount = nodes.filter((node) => node.group === "outbound").length;
    const missingCallAgent = nodes.some(
      (node) => node.kind === "phone-call" && !node.config.agent,
    );
    const missingTemplate = nodes.some(
      (node) =>
        (node.kind === "whatsapp-template" || node.kind === "whatsapp-notification") &&
        !node.config.templateName,
    );

    return [
      {
        id: "chk-triggers",
        label: triggerCount > 0 ? `${triggerCount} trigger node(s) active` : "Add a trigger node",
        detail:
          triggerCount > 0
            ? "Contacts can enter this workflow automatically."
            : "Every campaign needs at least one trigger in Triggers.",
        status: triggerCount > 0 ? "pass" : "warning",
      },
      {
        id: "chk-outbound",
        label:
          outboundCount > 0
            ? `${outboundCount} outbound step(s) configured`
            : "No outbound actions yet",
        detail:
          outboundCount > 0
            ? "Voice calls and WhatsApp templates respect the 9 AM–8 PM send window."
            : "Add Phone Call or WhatsApp Template to reach contacts.",
        status: outboundCount > 0 ? "pass" : "warning",
      },
      {
        id: "chk-agents",
        label: missingCallAgent ? "Phone Call missing voice agent" : "Voice agents assigned",
        detail: missingCallAgent
          ? "Select an AI voice agent inside the Phone Call node."
          : "Every Phone Call node has an agent and sender number.",
        status: missingCallAgent ? "warning" : "pass",
      },
      {
        id: "chk-templates",
        label: missingTemplate ? "WhatsApp node missing template" : "Meta templates mapped",
        detail: missingTemplate
          ? "Assign an approved template before starting the campaign."
          : "All WhatsApp nodes reference valid template names.",
        status: missingTemplate ? "warning" : "pass",
      },
    ];
  }, [nodes]);

  const warningCount = checklistItems.filter((item) => item.status === "warning").length;
  const zoomPercent = zoomLevels[zoomIndex] ?? 85;

  function commitNodes(nextNodes: CampaignWorkflowNode[]): void {
    setUndoStack((prev) => [...prev, { nodes }]);
    setRedoStack([]);
    setNodes(nextNodes);
    setHasUnsavedChanges(true);
    setJustSaved(false);
  }

  function addNodeFromPalette(item: CampaignPaletteItem): void {
    const lane: CampaignWorkflowNode["lane"] =
      item.group === "triggers"
        ? "inbound"
        : item.kind === "phone-call"
          ? "voice"
          : item.group === "writeback"
            ? "guardrail"
            : "whatsapp";

    const nextNode: CampaignWorkflowNode = {
      id: `${item.kind}-${Date.now()}`,
      group: item.group,
      kind: item.kind,
      title: item.title,
      subtitle: item.description,
      lane,
      ports: item.defaultPorts,
      config: { ...item.defaultConfig },
    };

    commitNodes([...nodes, nextNode]);
    setSelectedNodeId(nextNode.id);
  }

  function removeNode(nodeId: string): void {
    const nextNodes = nodes.filter((node) => node.id !== nodeId);
    commitNodes(nextNodes);
    if (selectedNodeId === nodeId) {
      setSelectedNodeId(nextNodes[0]?.id ?? null);
    }
  }

  function renameSelectedNode(nextTitle: string): void {
    if (!selectedNodeId) {
      return;
    }
    commitNodes(
      nodes.map((node) =>
        node.id === selectedNodeId ? { ...node, title: nextTitle } : node,
      ),
    );
  }

  function updateSelectedConfig(patch: Partial<CampaignNodeConfig>): void {
    if (!selectedNodeId) {
      return;
    }
    commitNodes(
      nodes.map((node) => {
        if (node.id !== selectedNodeId) {
          return node;
        }
        const nextConfig = { ...node.config, ...patch };
        let nextSubtitle = node.subtitle;
        if (node.kind === "router") {
          nextSubtitle = `${nextConfig.contactField ?? "field"} ${nextConfig.operator ?? "equals"} ${nextConfig.matchValue ?? ""}`;
        } else if (node.kind === "phone-call") {
          nextSubtitle = nextConfig.agent ?? "AI voice call";
        } else if (node.kind === "whatsapp-template") {
          nextSubtitle = `Template: ${nextConfig.templateName ?? "unset"}`;
        }
        return { ...node, config: nextConfig, subtitle: nextSubtitle };
      }),
    );
  }

  function applyTemplate(templateId: string): void {
    const preset = createWorkflowFromTemplate(templateId);
    const clonedNodes = preset.nodes.map((node, index) => ({
      ...node,
      id: `${node.id}-${Date.now()}-${index}`,
      config: { ...node.config },
    }));
    commitNodes(clonedNodes);
    setSelectedNodeId(clonedNodes[0]?.id ?? null);
    setShowTemplates(false);
  }

  function undo(): void {
    const prev = undoStack[undoStack.length - 1];
    if (!prev) {
      return;
    }
    setRedoStack((current) => [...current, { nodes }]);
    setUndoStack((current) => current.slice(0, -1));
    setNodes(prev.nodes);
    setHasUnsavedChanges(true);
    setJustSaved(false);
  }

  function redo(): void {
    const next = redoStack[redoStack.length - 1];
    if (!next) {
      return;
    }
    setUndoStack((current) => [...current, { nodes }]);
    setRedoStack((current) => current.slice(0, -1));
    setNodes(next.nodes);
    setHasUnsavedChanges(true);
    setJustSaved(false);
  }

  function saveWorkflow(): void {
    onSaveNodes(nodes);
    setHasUnsavedChanges(false);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  }

  function handleMouseDown(event: MouseEvent<HTMLDivElement>): void {
    if (activeTool !== "pan" || !viewportRef.current) {
      return;
    }
    panOriginRef.current = {
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewportRef.current.scrollLeft,
      scrollTop: viewportRef.current.scrollTop,
    };
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>): void {
    const origin = panOriginRef.current;
    if (!origin || !viewportRef.current) {
      return;
    }
    viewportRef.current.scrollLeft = origin.scrollLeft - (event.clientX - origin.x);
    viewportRef.current.scrollTop = origin.scrollTop - (event.clientY - origin.y);
  }

  function handleMouseUp(): void {
    panOriginRef.current = null;
  }

  return {
    nodes,
    selectedNode,
    selectedNodeId,
    expandedGroup,
    isPaletteCollapsed,
    activeTool,
    zoomPercent,
    showChecklist,
    showTemplates,
    hasUnsavedChanges,
    justSaved,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
    checklistItems,
    warningCount,
    viewportRef,
    setSelectedNodeId,
    setExpandedGroup,
    setIsPaletteCollapsed,
    setActiveTool,
    zoomOut: () => setZoomIndex((current) => Math.max(0, current - 1)),
    zoomIn: () =>
      setZoomIndex((current) => Math.min(zoomLevels.length - 1, current + 1)),
    setShowChecklist,
    setShowTemplates,
    addNodeFromPalette,
    removeNode,
    renameSelectedNode,
    updateSelectedConfig,
    applyTemplate,
    undo,
    redo,
    saveWorkflow,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
}
