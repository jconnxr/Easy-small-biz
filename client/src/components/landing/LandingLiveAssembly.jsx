import React from "react";
import TemplatePreview from "./TemplatePreview";

/**
 * Live Assembly section: restrained visual showing how structure emerges from clarity.
 * Reframed as conceptual illustration, not product demo.
 */
export default function LandingLiveAssembly({ assemblyPhase = 0 }) {
  return (
    <section className="landing-section landing-live-assembly">
      <div className="landing-live-assembly__container">
        <div className="landing-live-assembly__copy">
          <h2 className="landing-live-assembly__title">How structure emerges from your answers</h2>
          <p className="landing-live-assembly__body">
            This illustrates how clarity takes shape once you’ve answered a few guided questions. The preview reflects one possible outcome — a mapped view of intent, not a fixed template. What you see is structure and purpose, not a finished product.
          </p>
        </div>
        <div className="landing-live-assembly__preview-wrap">
          <TemplatePreview
            templateType="booking"
            templateVariant={0}
            assemblyPhase={assemblyPhase}
          />
        </div>
      </div>
    </section>
  );
}
