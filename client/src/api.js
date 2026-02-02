const API = "http://localhost:3001/api";

export async function updateBusiness(businessId, data) {
  const res = await fetch(`${API}/business/${businessId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Unable to save onboarding");
}

export async function generateWebsite(businessId) {
  const res = await fetch(`${API}/website/generate/${businessId}`, {
    method: "POST",
  });

  if (!res.ok) throw new Error("Unable to generate website");
}

export async function saveWebsite(businessId, content) {
  const res = await fetch(`${API}/website/${businessId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(content),
  });

  if (!res.ok) throw new Error("Unable to save website");
}

export async function fetchWebsite(businessId) {
  const res = await fetch(`${API}/website/${businessId}`);
  if (!res.ok) throw new Error("Unable to fetch website");
  return res.json();
}

/**
 * Refine value statement using full onboarding context.
 * Server acts as editor: preserves voice, clarifies from context, no hype.
 */
export async function refineValueStatement(rawText, context) {
  const res = await fetch(`${API}/ai/enhance-copy`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rawText, context }),
  });
  if (!res.ok) throw new Error("Unable to refine message");
  const data = await res.json();
  return data.enhanced;
}
