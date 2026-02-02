export function interpretOnboarding(answers) {
  const signals = {
    wantsBooking: false,
    sellsProducts: false,
    foodPickup: false,
    wantsProfessionalPresence: false
  };

  // --- Core intent detection ---
  if (
    answers.primaryGoal?.includes("appointment") ||
    answers.primaryGoal?.includes("booking")
  ) {
    signals.wantsBooking = true;
  }

  if (
    answers.primaryGoal?.includes("sell") ||
    answers.primaryGoal?.includes("products")
  ) {
    signals.sellsProducts = true;
  }

  if (
    answers.businessType?.includes("restaurant") ||
    answers.businessType?.includes("food")
  ) {
    signals.foodPickup = true;
  }

  if (
    answers.primaryGoal?.includes("professional") ||
    answers.primaryGoal?.includes("credibility")
  ) {
    signals.wantsProfessionalPresence = true;
  }

  // --- Website type decision ---
  let websiteType = "presence";

  if (signals.foodPickup) {
    websiteType = "food";
  } else if (signals.sellsProducts) {
    websiteType = "products";
  } else if (signals.wantsBooking) {
    websiteType = "booking";
  }

  // --- Complexity decision ---
  let complexityLevel = 1;

  if (websiteType === "booking") {
    complexityLevel = answers.bookingPreference === "online" ? 2 : 1;
  }

  if (websiteType === "products") {
    complexityLevel = answers.productCount > 10 ? 2 : 1;
  }

  if (websiteType === "food") {
    complexityLevel = answers.offersPickup ? 2 : 1;
  }

  return {
    websiteType,
    complexityLevel,
    signals
  };
}
