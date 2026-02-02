import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useScrollPosition } from "../components/landing/useScrollPosition";
import { useExplainerState } from "../components/landing/useExplainerState";
import { playLandingSnap, playLandingClick } from "../components/landing/landingSound";
import LandingContextHeader from "../components/landing/LandingContextHeader";
import LandingHero from "../components/landing/LandingHero";
import LandingLiveAssembly from "../components/landing/LandingLiveAssembly";
import LandingHowItWorks from "../components/landing/LandingHowItWorks";
import LandingWhyDifferent from "../components/landing/LandingWhyDifferent";
import LandingCta from "../components/landing/LandingCta";
import "../components/landing/landing.css";

export default function Landing() {
  const navigate = useNavigate();
  const sectionRefs = useRef([]);
  const scrollY = useScrollPosition();
  const { step, assemblyPhase } = useExplainerState(sectionRefs);

  const prevStepRef = useRef(-1);
  useEffect(() => {
    if (prevStepRef.current >= 0 && step !== prevStepRef.current) {
      playLandingSnap();
    }
    prevStepRef.current = step;
  }, [step]);

  const goToOnboarding = () => {
    playLandingClick();
    navigate("/onboarding");
  };

  return (
    <main className="landing-page">
      <LandingContextHeader />
      <div
        ref={(el) => (sectionRefs.current[0] = el)}
        className="landing-section"
      >
        <LandingHero onCta={goToOnboarding} scrollY={scrollY} />
      </div>

      <div
        ref={(el) => (sectionRefs.current[1] = el)}
        className="landing-section"
      >
        <LandingLiveAssembly assemblyPhase={assemblyPhase} />
      </div>

      <div
        ref={(el) => (sectionRefs.current[2] = el)}
        className="landing-section"
      >
        <LandingHowItWorks scrollY={scrollY} />
      </div>

      <div
        ref={(el) => (sectionRefs.current[3] = el)}
        className="landing-section"
      >
        <LandingWhyDifferent />
      </div>

      <div
        ref={(el) => (sectionRefs.current[4] = el)}
        className="landing-section"
      >
        <LandingCta onCta={goToOnboarding} />
      </div>
    </main>
  );
}
