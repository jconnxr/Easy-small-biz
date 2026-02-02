import React, { useRef, useState, useEffect } from "react";
import TemplatePreview from "./TemplatePreview";

const STEPS = [
  {
    title: "Answer a few guided questions",
    body: "You’ll describe your business, who you serve, and what you want to achieve. The questions are designed to surface intent — not to collect data for a form.",
  },
  {
    title: "Your answers reveal a structure",
    body: "What you say maps to a clear structure: how you present yourself, why someone should choose you, and how you work. Each part has a purpose.",
  },
  {
    title: "Structure becomes visible",
    body: "You’ll see how that structure translates into a coherent layout. The aim is to clarify what you’re committing to — not to impress.",
  },
  {
    title: "Review and adjust as needed",
    body: "You can refine wording and order. The goal is understanding and alignment, not a finished product yet.",
  },
  {
    title: "Move forward when ready",
    body: "When the picture is clear enough, you can take the next step. No obligation; the process is there to support clarity.",
  },
];

export default function LandingHowItWorks({ scrollY = 0 }) {
  const previewRef = useRef(null);
  const [previewInView, setPreviewInView] = useState(false);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setPreviewInView(entry.isIntersecting));
      },
      { threshold: 0.2, rootMargin: "0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const previewParallaxY = Math.min(scrollY * 0.04, 12);

  return (
    <section className="landing-how">
      <div className="landing-how__container">
        <div className="landing-how__copy">
          <h2 className="landing-how__title">What the process helps you understand</h2>
          <p className="landing-how__intro">
            A short series of guided steps. Each one is designed to clarify what your business needs before any commitment to tools or complexity.
          </p>
          {STEPS.map((step, i) => (
            <div key={i} className="landing-how__step landing-how__step--active">
              <h3 className="landing-how__step-title">{step.title}</h3>
              <p className="landing-how__step-body">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="landing-how__preview-wrap" ref={previewRef}>
          <div
            className={`landing-how__preview-sticky ${previewInView ? "landing-how__preview-sticky--active" : ""}`}
            style={{ transform: `translate3d(0, ${previewParallaxY}px, 0)` }}
          >
            <TemplatePreview templateType="product" templateVariant={0} assemblyPhase={4} />
          </div>
        </div>
      </div>
    </section>
  );
}
