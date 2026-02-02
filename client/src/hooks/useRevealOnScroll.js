import { useState, useEffect, useRef } from "react";

/**
 * Reveals content when element enters viewport.
 * Returns isVisible (true once revealed if once=true).
 * Uses opacity + transform only for animations.
 */
export function useRevealOnScroll(options = {}) {
  const { once = true, threshold = 0.15, rootMargin = "0px 0px -10% 0px" } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return [ref, isVisible];
}
