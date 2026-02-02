import { useState, useEffect, useRef } from "react";

/**
 * Maps which section is in view to explainer step (0–4).
 * When "Live Assembly" section (index 1) is in view, advances assemblyPhase 0→4 over time.
 */
export function useExplainerState(sectionRefs) {
  const [step, setStep] = useState(0);
  const [assemblyPhase, setAssemblyPhase] = useState(0);
  const timeoutsRef = useRef([]);
  const cleanupRef = useRef(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const refs = sectionRefs?.current;
      if (!refs || !Array.isArray(refs) || refs.length === 0) return;

      const clearAll = () => {
        timeoutsRef.current.forEach((id) => clearTimeout(id));
        timeoutsRef.current = [];
      };

      const observers = [];
      refs.forEach((el, index) => {
        if (!el) return;
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setStep(index);
                if (index === 1) {
                  clearAll();
                  setAssemblyPhase(0);
                  timeoutsRef.current = [
                    setTimeout(() => setAssemblyPhase(1), 500),
                    setTimeout(() => setAssemblyPhase(2), 1200),
                    setTimeout(() => setAssemblyPhase(3), 2000),
                    setTimeout(() => setAssemblyPhase(4), 2800),
                  ];
                }
              }
            });
          },
          { threshold: 0.35, rootMargin: "-5% 0px -5% 0px" }
        );
        observer.observe(el);
        observers.push(observer);
      });

      cleanupRef.current = () => {
        observers.forEach((o) => o.disconnect());
        clearAll();
      };
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (cleanupRef.current) cleanupRef.current();
      cleanupRef.current = null;
    };
  }, [sectionRefs]);

  return { step, assemblyPhase };
}
