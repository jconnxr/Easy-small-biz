import { useState, useEffect, useRef } from "react";

/**
 * Typewriter effect: reveals text character-by-character (or word-by-word).
 * Respects prefers-reduced-motion (shows full text immediately).
 * Returns { displayedText, isComplete }.
 */
export function useTypewriter(
  fullText,
  options = {}
) {
  const {
    speed = 40,
    delay = 0,
    wordBased = false,
    run = true,
  } = options;

  const [displayed, setDisplayed] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const indexRef = useRef(0);
  const delayDoneRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!fullText || !run) {
      setDisplayed("");
      setIsComplete(false);
      indexRef.current = 0;
      delayDoneRef.current = false;
      return;
    }

    if (prefersReducedMotion) {
      setDisplayed(fullText);
      setIsComplete(true);
      return;
    }

    indexRef.current = 0;
    delayDoneRef.current = false;
    setDisplayed("");
    setIsComplete(false);

    let delayId;
    if (delay > 0) {
      delayId = setTimeout(() => {
        delayDoneRef.current = true;
      }, delay);
    } else {
      delayDoneRef.current = true;
    }

    const tokens = wordBased
      ? fullText.split(/\s+/).filter(Boolean)
      : fullText.split("");

    let intervalId;
    const tick = () => {
      if (!delayDoneRef.current) return;
      const i = indexRef.current;
      if (i >= tokens.length) {
        setIsComplete(true);
        if (intervalId) clearInterval(intervalId);
        return;
      }
      indexRef.current = i + 1;
      setDisplayed(
        wordBased
          ? tokens.slice(0, i + 1).join(" ") + (i + 1 < tokens.length ? " " : "")
          : tokens.slice(0, i + 1).join("")
      );
    };

    intervalId = setInterval(tick, wordBased ? speed * 3 : speed);

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (delayId) clearTimeout(delayId);
    };
  }, [fullText, speed, delay, wordBased, run, prefersReducedMotion]);

  return {
    displayedText: prefersReducedMotion ? fullText : displayed,
    isComplete: prefersReducedMotion ? true : isComplete,
  };
}
