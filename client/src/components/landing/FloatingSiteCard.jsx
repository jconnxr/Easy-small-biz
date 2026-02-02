import React from "react";

/**
 * Mini website preview card for the landing background.
 * JSX-only (no images). Non-interactive. Themes: booking, product, food.
 */
export default function FloatingSiteCard({ config, size, depth, delay, tilt, style: styleProp }) {
  const { type, headline, subtext, cta } = config;

  const sizeClass = size === "medium" ? "floating-card--medium" : "floating-card--small";
  const depthClass = depth === "far" ? "floating-card--far" : depth === "mid" ? "floating-card--mid" : "floating-card--near";
  const themeClass = `floating-card--${type}`;

  return (
    <div
      className={`floating-card ${sizeClass} ${depthClass} ${themeClass}`}
      style={{ animationDelay: `${delay}s`, ...styleProp }}
      aria-hidden
    >
      <div className="floating-card__wrap" style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="floating-card__inner">
        {/* Fake header bar */}
        <div className="floating-card__header">
          <span className="floating-card__brand">Site</span>
          <div className="floating-card__nav-dots">
            <span />
            <span />
            <span />
          </div>
        </div>
        {/* Hero area */}
        <div className="floating-card__hero">
          <div className="floating-card__headline">{headline}</div>
          <div className="floating-card__subtext">{subtext}</div>
          <div className="floating-card__cta">{cta}</div>
        </div>
      </div>
      </div>
    </div>
  );
}
