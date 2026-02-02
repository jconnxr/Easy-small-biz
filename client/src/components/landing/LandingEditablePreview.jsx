import React from "react";
import AssemblyPreview from "./AssemblyPreview";

export default function LandingEditablePreview({ onCta }) {
  return (
    <section className="landing-editable">
      <div className="landing-editable__container">
        <div className="landing-editable__copy">
          <h2 className="landing-editable__title">Preview and edit everything</h2>
          <p className="landing-editable__body">
            Your generated site isn’t locked. Change any headline, paragraph, or section. Add services, tweak your process steps, or update contact info — all from one simple editor.
          </p>
          <p className="landing-editable__body">
            When you’re happy, save. Reload the editor anytime and your changes are there. No surprises.
          </p>
          <button type="button" className="landing-editable__cta" onClick={onCta}>
            Build My Website
          </button>
        </div>
        <div className="landing-editable__preview">
          <AssemblyPreview phase={4} />
        </div>
      </div>
    </section>
  );
}
