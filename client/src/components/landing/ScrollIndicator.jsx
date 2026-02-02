import React from "react";

/**
 * Scroll indicator at bottom center of hero.
 * Fades as user scrolls (opacity from scrollY).
 * Pure CSS animation; transform + opacity only for performance.
 */
export default function ScrollIndicator({ scrollY = 0 }) {
  const fadeThreshold = 280;
  const opacity = Math.max(0, 1 - scrollY / fadeThreshold);

  if (opacity <= 0) return null;

  return (
    <div
      className="scroll-indicator"
      style={{ opacity }}
      aria-hidden
    >
      <div className="scroll-indicator__chevron" />
    </div>
  );
}
