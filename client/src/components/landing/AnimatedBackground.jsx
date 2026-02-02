import React, { useMemo } from "react";
import FloatingSiteCard from "./FloatingSiteCard";
import { FLOATING_CARD_CONFIGS } from "./cardData";
import "./landingAnimations.css";

const CARD_COUNT = 10;
const MOBILE_CARD_COUNT = 6;

/**
 * Returns a stable set of positions and variants so cards don't jump on re-render.
 * Positions avoid center (behind hero); depth/size/delay/tilt are randomized per index.
 */
function useCardLayout(isMobile) {
  return useMemo(() => {
    const count = isMobile ? MOBILE_CARD_COUNT : CARD_COUNT;
    const layouts = [];

    // Positions: spread around viewport, avoid center 40% (hero zone)
    const positions = [
      { left: 5, top: 8 },
      { left: 78, top: 12 },
      { left: 12, top: 65 },
      { left: 82, top: 70 },
      { left: 25, top: 25 },
      { left: 70, top: 35 },
      { left: 18, top: 48 },
      { left: 75, top: 55 },
      { left: 8, top: 82 },
      { left: 85, top: 18 },
      { left: 35, top: 78 },
      { left: 60, top: 8 },
    ];

    const sizes = ["small", "medium"];
    const depths = ["far", "mid", "near"];

    for (let i = 0; i < count; i++) {
      const pos = positions[i % positions.length];
      layouts.push({
        ...pos,
        size: sizes[i % sizes.length],
        depth: depths[i % depths.length],
        delay: (i * 3.2) % 20,
        tilt: (i % 5) * 1.2 - 2,
      });
    }

    return layouts;
  }, [isMobile]);
}

export default function AnimatedBackground() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const layouts = useCardLayout(isMobile);
  const configs = FLOATING_CARD_CONFIGS;

  return (
    <div className="floating-bg" aria-hidden>
      {layouts.map((layout, i) => (
        <FloatingSiteCard
          key={i}
          config={configs[i % configs.length]}
          size={layout.size}
          depth={layout.depth}
          delay={layout.delay}
          tilt={layout.tilt}
          style={{
            left: `${layout.left}%`,
            top: `${layout.top}%`,
          }}
        />
      ))}
    </div>
  );
}
