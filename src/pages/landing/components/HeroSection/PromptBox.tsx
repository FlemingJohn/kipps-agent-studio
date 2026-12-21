import type { KeyboardEvent } from "react";
import { quickPromptChips } from "../../../../data/landing/heroData";
import {
  ArrowRightIcon,
  PromptChipIcon,
} from "../../../../icons/ui/GeneralIcons";
import type { PromptBoxProps } from "../../../../types/landing";

export function PromptBox({
  promptText,
  selectedChipId,
  onPromptTextChange,
  onSelectChip,
  onSubmitPrompt,
}: PromptBoxProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmitPrompt();
    }
  }

  return (
    <>
      <div className="prompt-shell">
        <textarea
          className="prompt-textarea"
          value={promptText}
          onChange={(event) => onPromptTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe the agent or workflow to build..."
          aria-label="Describe the agent or workflow to build"
        />

        <div className="prompt-footer">
          <div className="prompt-hint">
            <span className="keycap">Enter</span>
            <span>to start</span>
          </div>

          <button
            type="button"
            className="prompt-submit"
            aria-label="Generate agent blueprint"
            onClick={onSubmitPrompt}
          >
            <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>

      <div className="chips-row">
        {quickPromptChips.map((chip) => {
          const isActive = chip.id === selectedChipId;
          return (
            <button
              key={chip.id}
              type="button"
              className={isActive ? "chip-button chip-button-active" : "chip-button"}
              onClick={() => onSelectChip(chip)}
            >
              <PromptChipIcon iconName={chip.iconName} />
              <span>{chip.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
