import React from "react";
import ScrollIndicator from "./ScrollIndicator";
import { useTypewriter } from "../../hooks/useTypewriter";

const CONTENT_PARALLAX_RATE = 0.2;
const CONTENT_PARALLAX_MAX = 36;
const BG_PARALLAX_RATE = 0.1;
const BG_PARALLAX_MAX = 20;

const HEADLINE = "Start With Clarity";

export default function LandingHero({ onCta, scrollY = 0 }) {
  const contentY = -Math.min(scrollY * CONTENT_PARALLAX_RATE, CONTENT_PARALLAX_MAX);
  const bgY = -Math.min(scrollY * BG_PARALLAX_RATE, BG_PARALLAX_MAX);

  const { displayedText: headlineText, isComplete } = useTypewriter(HEADLINE, {
    speed: 35,
    delay: 400,
    run: true,
  });

  return (
    <section className="landing-hero">
      <div
        className="landing-hero__bg"
        style={{ transform: `translate3d(0, ${bgY}px, 0)` }}
        aria-hidden
      />
      <div
        className="landing-hero__inner"
        style={{ transform: `translate3d(0, ${contentY}px, 0)` }}
      >
        <p className="landing-hero__eyebrow">Guided clarity process</p>
        <h1 className="landing-hero__headline">
          {headlineText}
          {!isComplete && <span className="landing-hero__cursor" aria-hidden />}
        </h1>
        <p className="landing-hero__subhead">
          This is a guided starting point designed to help you understand what your business actually needs before committing to systems, tools, or complexity. You’ll answer a short series of questions to help map your website foundation. This process is designed to provide clarity, not force decisions.
        </p>
        <button type="button" className="landing-hero__cta" onClick={onCta}>
          Begin the clarity process
        </button>
        <p className="landing-hero__trust">No commitment required. You’ll be guided step-by-step.</p>
        <p className="landing-hero__trust">For local services, retail, food & beverage, and professional services</p>
        <div className="landing-hero__badges">
          {["Local Services", "Retail", "Food & Beverage", "Professional Services"].map((label) => (
            <span key={label} className="landing-hero__badge">{label}</span>
          ))}
        </div>
      </div>
      <ScrollIndicator scrollY={scrollY} />
    </section>
  );
}
