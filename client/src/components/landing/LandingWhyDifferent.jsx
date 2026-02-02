import React from "react";
import TemplatePreview from "./TemplatePreview";

/**
 * Why clarity comes first: reinforces advisory philosophy, not product differentiation.
 */
export default function LandingWhyDifferent() {
  return (
    <section className="landing-section landing-why-different">
      <div className="landing-why-different__container">
        <div className="landing-why-different__copy">
          <h2 className="landing-why-different__title">Why clarity comes first</h2>
          <p className="landing-why-different__body">
            Most businesses choose systems and tools before they understand what they need. This process inverts that: you clarify intent and structure first, then see what that looks like.
          </p>
          <p className="landing-why-different__body">
            The outcome reflects your answers — booking, product, or service-oriented — so the result is aligned with how you think about your business, not a generic template. Understanding intent matters more than the tool.
          </p>
        </div>
        <div className="landing-why-different__preview">
          <TemplatePreview templateType="food" templateVariant={0} assemblyPhase={4} />
        </div>
      </div>
    </section>
  );
}
