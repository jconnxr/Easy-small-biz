/**
 * Client-side rewrite of the value statement.
 * No API calls — rule-based enhancement for clearer, more confident, persuasive copy.
 * Returns the rewritten string, or null if input is empty/too short (caller should do nothing).
 */

const MIN_LENGTH = 10;

// Expansions: [pattern, replacement] — applied with case-insensitive match
const EXPANSIONS = [
  [/\bwe do\b/gi, "We provide"],
  [/\bwe offer\b/gi, "We offer"],
  [/\bwe provide\b/gi, "We provide"],
  [/\bfor homes and businesses\b/gi, "for reliable residential and commercial clients"],
  [/\bhomes and businesses\b/gi, "reliable residential and commercial clients"],
  [/\bhome and business\b/gi, "residential and commercial clients"],
  [/\bfor homes\b/gi, "for homeowners"],
  [/\bfor businesses\b/gi, "for businesses"],
  // "We provide X for" → "We provide X services for" (skip if X is already "services")
  [/\b(We provide) (\w+)( for)/gi, (_, lead, word, tail) =>
    word.toLowerCase() === "services" ? lead + word + tail : lead + word + " services" + tail],
];

// Professional closing phrases
const CLOSING_GENERIC =
  ", helping you get results you can count on quickly and professionally.";
const CLOSING_RESIDENTIAL_COMMERCIAL =
  ", helping homeowners and businesses solve problems quickly and professionally.";

function capitalizeFirst(str) {
  if (!str || !str.trim()) return str;
  const s = str.trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function ensureEndPunctuation(str) {
  const s = str.trim();
  if (!s) return s;
  if (/[.!?]$/.test(s)) return s;
  return s + ".";
}

/**
 * Rewrites the value statement to be clearer, more confident, and persuasive.
 * Replaces (does not append). Returns null if input is empty or too short.
 *
 * @param {string} raw - User's value statement
 * @returns {string|null} Rewritten string, or null to do nothing
 */
export function enhanceValueStatement(raw) {
  const cleaned = typeof raw === "string" ? raw.trim() : "";
  if (cleaned.length < MIN_LENGTH) return null;

  let out = cleaned;

  // Apply expansions
  for (const [pattern, replacement] of EXPANSIONS) {
    out = out.replace(pattern, replacement);
  }

  // Ensure first character is uppercase
  out = capitalizeFirst(out);

  // Ensure sentence ends with punctuation
  out = ensureEndPunctuation(out);

  // If still short (e.g. one clause), add a professional benefit phrase once (no duplication)
  const withoutTrailing = out.replace(/[.!?]+$/, "");
  if (withoutTrailing.length < 80 && !/helping|so you can|you can count|professional|reliable|quality/.test(out)) {
    const closing = /residential|commercial|homeowners|home and business|homes and businesses/.test(cleaned)
      ? CLOSING_RESIDENTIAL_COMMERCIAL
      : CLOSING_GENERIC;
    out = withoutTrailing + closing;
  }

  return out;
}
