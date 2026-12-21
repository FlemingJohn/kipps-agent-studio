import { ActionModal } from "../../components/ActionModal/ActionModal";
import { MarketingLayout } from "../../layouts/MarketingLayout/MarketingLayout";
import type { LandingPageProps } from "../../types/landing";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { PlatformSection } from "./components/PlatformSection/PlatformSection";
import { TopNavigation } from "./components/TopNavigation/TopNavigation";
import { TrustedLogos } from "./components/TrustedLogos/TrustedLogos";
import { WorkflowHowItWorksSection } from "./components/WorkflowHowItWorks/WorkflowHowItWorksSection";

export function LandingPage({
  showDemoModal,
  onOpenAction,
  onCloseDemoModal,
}: LandingPageProps) {
  return (
    <MarketingLayout
      header={<TopNavigation onOpenModal={onOpenAction} />}
      hero={<HeroSection />}
      trustedStrip={<TrustedLogos />}
      sections={
        <>
          <WorkflowHowItWorksSection />
          <PlatformSection onOpenModal={onOpenAction} />
        </>
      }
      modal={showDemoModal ? <ActionModal mode="demo" onClose={onCloseDemoModal} /> : null}
    />
  );
}
