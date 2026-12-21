import { ArrowRightIcon } from "../../../../icons/ui/GeneralIcons";
import { useLandingHero } from "../../hooks/useLandingHero";
import { BlueprintPanel } from "./BlueprintPanel";
import { PromptBox } from "./PromptBox";
import "./HeroSection.css";

export function HeroSection() {
  const {
    promptText,
    selectedChipId,
    activeBlueprint,
    setPromptText,
    handleSelectChip,
    handleSubmitPrompt,
    handleCloseBlueprint,
  } = useLandingHero();

  return (
    <section className="hero-main" id="top">
      <a className="announcement-pill" href="#workflows">
        <span className="announcement-badge">New</span>
        <span>Introducing Kipps Agent Studio 2.0 — Agents as code</span>
        <ArrowRightIcon size={13} />
      </a>

      <h1 className="hero-headline">
        Your always-on
        <br />
        agent factory
      </h1>

      <PromptBox
        promptText={promptText}
        selectedChipId={selectedChipId}
        onPromptTextChange={setPromptText}
        onSelectChip={handleSelectChip}
        onSubmitPrompt={handleSubmitPrompt}
      />

      {activeBlueprint ? (
        <BlueprintPanel blueprint={activeBlueprint} onClose={handleCloseBlueprint} />
      ) : null}
    </section>
  );
}
