import { useState, useEffect } from "react";

/**
 * Observes step elements and returns the current assembly phase (0–4).
 * When a step element crosses into view, phase advances to that step.
 */
export function useScrollAssembly(stepRefs) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let cleanup = null;

    const setup = () => {
      const refs = stepRefs.current;
      if (!refs || !Array.isArray(refs)) return;

      const observers = [];
      const threshold = 0.3;

      refs.forEach((el, index) => {
        if (!el) return;
        const observer = new IntersectionObserver(
          (entries) => {
            if (cancelled) return;
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setPhase((prev) => Math.max(prev, index));
              }
            });
          },
          { threshold, rootMargin: "-10% 0px -10% 0px" }
        );
        observer.observe(el);
        observers.push(observer);
      });

      return () => observers.forEach((o) => o.disconnect());
    };

    const id = requestAnimationFrame(() => {
      if (cancelled) return;
      cleanup = setup();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
      if (cleanup) cleanup();
    };
  }, [stepRefs]);

  return phase;
}
