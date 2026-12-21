import { useState } from "react";
import { quickPromptChips } from "../../../data/landing/heroData";
import type { GeneratedBlueprint, QuickPromptChip } from "../../../types/landing";

function buildCustomBlueprint(promptText: string): GeneratedBlueprint {
  const cleanPrompt = promptText.trim();
  const shortTitle = cleanPrompt.length > 48 ? `${cleanPrompt.slice(0, 48)}...` : cleanPrompt;
  return {
    title: `Studio Plan · ${shortTitle}`,
    summary: "Generated a modular Kipps resource folder ready for diff, trace testing, and deployment.",
    agentFilePreview: [
      "name: Custom Kipps Agent",
      "type: whatsapp",
      "model: gemini-3.7-flash",
      `instructions: "${cleanPrompt}"`,
      "functions: [handle_customer_request]",
    ],
    steps: [
      "Review generated agent.yaml and webhook schema locally",
      "Run kipps diff to verify changes before applying",
      "Test interactively with kipps chat and tail live traces",
    ],
  };
}

export function useLandingHero() {
  const [promptText, setPromptText] = useState("");
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const [activeBlueprint, setActiveBlueprint] = useState<GeneratedBlueprint | null>(null);

  function handleSelectChip(chip: QuickPromptChip): void {
    setSelectedChipId(chip.id);
    setPromptText(chip.promptText);
    setActiveBlueprint({
      title: chip.blueprintTitle,
      summary: chip.summary,
      agentFilePreview: chip.agentFilePreview,
      steps: chip.steps,
    });
  }

  function handleSubmitPrompt(): void {
    const trimmed = promptText.trim();
    if (trimmed.length === 0) {
      const defaultChip = quickPromptChips[0];
      if (defaultChip) {
        handleSelectChip(defaultChip);
      }
      return;
    }

    const matchingChip = quickPromptChips.find((chip) => chip.promptText === trimmed);
    if (matchingChip) {
      handleSelectChip(matchingChip);
      return;
    }

    setSelectedChipId(null);
    setActiveBlueprint(buildCustomBlueprint(trimmed));
  }

  function handleCloseBlueprint(): void {
    setActiveBlueprint(null);
  }

  return {
    promptText,
    selectedChipId,
    activeBlueprint,
    setPromptText,
    handleSelectChip,
    handleSubmitPrompt,
    handleCloseBlueprint,
  };
}
