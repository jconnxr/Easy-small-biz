import React from "react";
import jjLockup from "../../assets/logos/jj-lockup.png";

const JJ_SITE_URL = "https://jj-systems-group.vercel.app";

/**
 * Minimal context header for the builder landing page only.
 * Reinforces continuity with J&J Systems Group — not a nav bar, not global.
 * Renders only on the landing/entry screen.
 * Optional logoSrc: override to use a different logo image.
 */
export default function LandingContextHeader({ logoSrc = jjLockup }) {
  return (
    <header className="landing-context-header" aria-label="Context">
      <div className="landing-context-header__inner">
        <a
          href={JJ_SITE_URL}
          className="landing-context-header__back"
          rel="noopener noreferrer"
        >
          Back to Website
        </a>
        <span className="landing-context-header__spacer" aria-hidden />
        <div className="landing-context-header__brand">
          {logoSrc ? (
            <img
              src={logoSrc}
              alt="J&J Systems Group"
              className="landing-context-header__logo-img"
            />
          ) : (
            <span className="landing-context-header__logo">J&J Systems Group</span>
          )}
          <span className="landing-context-header__tagline">
            Start With Clarity — a guided process by J&J Systems Group
          </span>
        </div>
        <span className="landing-context-header__spacer" aria-hidden />
      </div>
    </header>
  );
}
