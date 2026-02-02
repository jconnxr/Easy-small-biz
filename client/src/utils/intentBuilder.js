// client/src/utils/intentBuilder.js

export function buildIntentProfile(form) {
  const {
    interactionModel,
    primaryGoal,
    services,
    sellingProducts,
  } = form;

  const hasServices =
    Array.isArray(services) &&
    services.some((s) => s.title && s.title.trim());

  // --- WEBSITE TYPE INFERENCE ---
  let websiteType = "visibility";

  if (primaryGoal === "appointments") {
    websiteType = "booking";
  }

  if (primaryGoal === "sell_products") {
    websiteType = "commerce";
  }

  // --- REALITY OVERRIDE ---
  if (interactionModel === "offline" && websiteType !== "booking") {
    websiteType = "visibility";
  }

  // --- COMPLEXITY INFERENCE ---
  let complexity = "simple";

  if (websiteType === "booking") {
    complexity = "simple_booking";
  }

  if (websiteType === "commerce") {
    complexity = "basic_store";
  }

  if (websiteType === "booking" && interactionModel === "online") {
    complexity = "advanced_booking";
  }

  // --- SAFETY NET ---
  if (!hasServices && websiteType === "booking") {
    websiteType = "visibility";
    complexity = "simple";
  }

  return {
    websiteType,        // booking | commerce | visibility
    complexity,         // simple | simple_booking | advanced_booking | basic_store
    inferred: true,
    confidence: "medium", // placeholder for future AI scoring
  };
}
