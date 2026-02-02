import express from "express";

const router = express.Router();

/**
 * POST /api/ai/enhance-copy
 */
router.post("/enhance-copy", async (req, res) => {
  try {
    const { rawText, context } = req.body;

    if (!rawText || typeof rawText !== "string") {
      return res.status(400).json({ error: "Missing rawText" });
    }

    // ⚠️ TEMP: Safe mock implementation
    // This lets the full flow work before real AI is wired
    const enhanced = enhanceLocally(rawText, context);

    res.json({ enhanced });
  } catch (err) {
    console.error("AI enhance error:", err);
    res.status(500).json({ error: "AI enhancement failed" });
  }
});

/**
 * Editor-style refinement: preserve user voice, clarify from context only.
 * No generic positioning, no invented claims, no marketing hype.
 * Uses full onboarding context (name, businessType, goals, priority, location, etc.).
 */
function enhanceLocally(text, context = {}) {
  const raw = typeof text === "string" ? text.trim() : "";
  if (!raw) return "";

  let out = raw;

  // Capitalize first letter
  out = out.charAt(0).toUpperCase() + out.slice(1);

  // Ensure single trailing punctuation
  out = out.replace(/\s*[.!?]+$/, "").trim();
  if (out && !/[.!?]$/.test(out)) out = out + ".";

  // Optional: if user didn't anchor with business name and we have it, prepend once (grounded, not hype)
  const name = context.name || context.businessName;
  if (name && name.trim()) {
    const nameClean = name.trim();
    const startsWithName = new RegExp(`^${escapeRegex(nameClean)}[\\s—:-]`, "i").test(out);
    if (!startsWithName && out.length > 0) {
      out = `${nameClean} — ${out}`;
    }
  }

  return out;
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default router;
