export function interpretOnboarding(form) {
  if (!form) return null;

  let type = "professional";
  let complexity = "standard";
  let label = "Professional website · Standard complexity";
  let description =
    "Best for businesses that want a clean, credible online presence without complex systems.";

  // Booking logic
  if (
    form.desiredAction === "appointment" ||
    form.contactMethod === "appointments"
  ) {
    type = "booking";
    complexity = "simple";
    label = "Booking website · Simple scheduling";
    description =
      "Best for service businesses that rely on appointments and customer scheduling.";
  }

  // Product logic (future-safe)
  if (form.businessModel === "products") {
    type = "ecommerce";
    complexity = "standard";
    label = "Product website · Online selling";
    description =
      "Best for businesses that sell products online or offer pickup options.";
  }

  return {
    type,
    complexity,
    label,
    description,
  };
}
