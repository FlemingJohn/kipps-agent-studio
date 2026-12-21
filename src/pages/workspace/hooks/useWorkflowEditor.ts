import { useRef, useState, type MouseEvent } from "react";
import {
  editorChannelOptions,
  editorWorkspaceOptions,
  workflowZoomSteps,
} from "../../../data/workspace/workflowPipelinesData";
import { useCycleOption } from "../../../hooks/useCycleOption";
import type {
  EditorSnapshot,
  WorkflowEditorTool,
  WorkflowPipelinePreset,
  WorkflowZoomPercent,
} from "../../../types/workflowEditor";

export function useWorkflowEditor(
  pipeline: WorkflowPipelinePreset,
  onSavePipeline: (workflowTitle: string, workspaceName: string) => void,
) {
  const [workflowTitle, setWorkflowTitle] = useState(pipeline.title);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [showSetupPopover, setShowSetupPopover] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    pipeline.nodes[1]?.id ?? pipeline.nodes[0]?.id ?? "",
  );
  const [activeTool, setActiveTool] = useState<WorkflowEditorTool>("select");
  const [zoomIndex, setZoomIndex] = useState(1);
  const [undoStack, setUndoStack] = useState<EditorSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<EditorSnapshot[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  const workspaceOption = useCycleOption(editorWorkspaceOptions, "repairo-prod");
  const channelOption = useCycleOption(editorChannelOptions, "WhatsApp + Voice");

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragOriginRef = useRef<{ x: number; y: number; scrollLeft: number; scrollTop: number } | null>(null);

  const zoomPercent: WorkflowZoomPercent = workflowZoomSteps[zoomIndex] ?? 74;

  function pushSnapshot(): void {
    setUndoStack((previous) => [
      ...previous,
      { title: workflowTitle, setupDone: isSetupComplete },
    ]);
    setRedoStack([]);
    setIsSaved(false);
  }

  function startEditingTitle(): void {
    setIsEditingTitle(true);
  }

  function finishEditingTitle(nextTitle: string): void {
    const clean = nextTitle.trim();
    if (clean.length > 0 && clean !== workflowTitle) {
      pushSnapshot();
      setWorkflowTitle(clean);
    }
    setIsEditingTitle(false);
  }

  function toggleSetupPopover(): void {
    setShowSetupPopover((current) => !current);
  }

  function confirmSetup(): void {
    if (!isSetupComplete) {
      pushSnapshot();
      setIsSetupComplete(true);
    }
    setShowSetupPopover(false);
  }

  function undo(): void {
    const previous = undoStack[undoStack.length - 1];
    if (!previous) {
      return;
    }
    setRedoStack((current) => [
      ...current,
      { title: workflowTitle, setupDone: isSetupComplete },
    ]);
    setUndoStack((current) => current.slice(0, -1));
    setWorkflowTitle(previous.title);
    setIsSetupComplete(previous.setupDone);
    setIsSaved(false);
  }

  function redo(): void {
    const next = redoStack[redoStack.length - 1];
    if (!next) {
      return;
    }
    setUndoStack((current) => [
      ...current,
      { title: workflowTitle, setupDone: isSetupComplete },
    ]);
    setRedoStack((current) => current.slice(0, -1));
    setWorkflowTitle(next.title);
    setIsSetupComplete(next.setupDone);
    setIsSaved(false);
  }

  function zoomOut(): void {
    setZoomIndex((current) => Math.max(0, current - 1));
  }

  function zoomIn(): void {
    setZoomIndex((current) => Math.min(workflowZoomSteps.length - 1, current + 1));
  }

  function handleCanvasMouseDown(event: MouseEvent<HTMLDivElement>): void {
    if (activeTool !== "pan" || !viewportRef.current) {
      return;
    }
    dragOriginRef.current = {
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewportRef.current.scrollLeft,
      scrollTop: viewportRef.current.scrollTop,
    };
  }

  function handleCanvasMouseMove(event: MouseEvent<HTMLDivElement>): void {
    const origin = dragOriginRef.current;
    if (!origin || !viewportRef.current) {
      return;
    }
    viewportRef.current.scrollLeft = origin.scrollLeft - (event.clientX - origin.x);
    viewportRef.current.scrollTop = origin.scrollTop - (event.clientY - origin.y);
  }

  function handleCanvasMouseUp(): void {
    dragOriginRef.current = null;
  }

  function handleSave(): void {
    setIsSaved(true);
    onSavePipeline(workflowTitle, workspaceOption.selectedValue);
  }

  return {
    workflowTitle,
    isEditingTitle,
    isSetupComplete,
    showSetupPopover,
    selectedNodeId,
    activeTool,
    zoomPercent,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
    isSaved,
    selectedWorkspace: workspaceOption.selectedValue,
    cycleWorkspace: workspaceOption.cycleOption,
    selectedChannel: channelOption.selectedValue,
    cycleChannel: channelOption.cycleOption,
    viewportRef,
    setWorkflowTitle,
    startEditingTitle,
    finishEditingTitle,
    toggleSetupPopover,
    confirmSetup,
    setSelectedNodeId,
    setActiveTool,
    zoomOut,
    zoomIn,
    undo,
    redo,
    handleCanvasMouseDown,
    handleCanvasMouseMove,
    handleCanvasMouseUp,
    handleSave,
  };
}
