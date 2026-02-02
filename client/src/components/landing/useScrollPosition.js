import { useState, useEffect } from "react";

/**
 * Tracks window scrollY with passive listener and RAF batching.
 * GPU-friendly: use returned value for transform/opacity only.
 */
export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = null;
    let lastY = 0;

    const handleScroll = () => {
      if (rafId != null) return;
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY ?? window.pageYOffset;
        if (y !== lastY) {
          lastY = y;
          setScrollY(y);
        }
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  return scrollY;
}
