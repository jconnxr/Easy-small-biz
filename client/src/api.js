const API_BASE = "http://localhost:3001/api";

export const createBusiness = async ({ name, type }) => {
  const response = await fetch(`${API_BASE}/business`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, type })
  });

  if (!response.ok) {
    throw new Error("Unable to create business.");
  }

  return response.json();
};

export const updateBusiness = async (businessId, payload) => {
  const response = await fetch(`${API_BASE}/business/${businessId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Unable to save onboarding.");
  }

  return response.json();
};

export const generateWebsite = async (businessId) => {
  const response = await fetch(`${API_BASE}/website/${businessId}`, {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Unable to generate website.");
  }

  return response.json();
};

export const fetchWebsite = async (businessId) => {
  const response = await fetch(`${API_BASE}/website/${businessId}`);

  if (!response.ok) {
    throw new Error("Unable to fetch website.");
  }

  return response.json();
};

export const saveWebsite = async (businessId, content) => {
  const response = await fetch(`${API_BASE}/website/${businessId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });

  if (!response.ok) {
    throw new Error("Unable to save website.");
  }

  return response.json();
};

export const submitLead = async (payload) => {
  const response = await fetch(`${API_BASE}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Unable to submit lead.");
  }

  return response.json();
};

export const flagNeedHelp = async (businessId) => {
  const response = await fetch(`${API_BASE}/help/${businessId}`, {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Unable to flag help request.");
  }

  return response.json();
};
