export function enhanceValueStatement(input) {
  if (!input) return "";
  return `We are proud to offer ${input.toLowerCase()}, delivering reliable service and a great experience every time.`;
}

export function generateWhyUs() {
  return [
    "Locally owned and trusted",
    "Focused on customer experience",
    "Designed to save you time",
  ];
}

export function enhanceParagraph(text) {
  if (!text) return "";

  return `✨ ${text} — rewritten to sound clearer, more professional, and customer-focused.`;
}

export function enhanceBullets(bullets = []) {
  return bullets.map(
    (b) => `✨ ${b} with a stronger customer benefit`
  );
}
