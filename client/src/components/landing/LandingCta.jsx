import React from "react";

export default function LandingCta({ onCta }) {
  return (
    <section className="landing-cta">
      <div className="landing-cta__inner">
        <h2 className="landing-cta__headline">Ready to clarify your foundation?</h2>
        <p className="landing-cta__sub">
          A few questions. A live preview. No commitment required. You’ll be guided step-by-step.
        </p>
        <button type="button" className="landing-cta__button" onClick={onCta}>
          Begin the clarity process
        </button>
      </div>
    </section>
  );
}
