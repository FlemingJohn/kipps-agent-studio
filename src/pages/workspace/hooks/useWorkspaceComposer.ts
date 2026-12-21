import {
  workspaceComputeProfiles,
  workspaceModels,
  workspacePersonas,
  workspaceRunModes,
  workspaceSources,
} from "../../../data/workspace/composerData";
import { useCycleOption } from "../../../hooks/useCycleOption";

export function useWorkspaceComposer() {
  const persona = useCycleOption(workspacePersonas, "Agent Builder");
  const runMode = useCycleOption(workspaceRunModes, "Auto");
  const model = useCycleOption(workspaceModels, "Gemini 3.7 Flash");
  const source = useCycleOption(workspaceSources, "Start from scratch");
  const compute = useCycleOption(workspaceComputeProfiles, "2 vCPU · 2 GB (Lite)");

  return {
    selectedPersona: persona.selectedValue,
    cyclePersona: persona.cycleOption,
    selectedRunMode: runMode.selectedValue,
    cycleRunMode: runMode.cycleOption,
    selectedModel: model.selectedValue,
    cycleModel: model.cycleOption,
    selectedSource: source.selectedValue,
    cycleSource: source.cycleOption,
    selectedCompute: compute.selectedValue,
    cycleCompute: compute.cycleOption,
  };
}
