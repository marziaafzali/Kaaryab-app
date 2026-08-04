const STORAGE_KEY = "userOpportunities";

// Get user-added opportunities
export function getUserOpportunities() {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

// Save all user opportunities
export function saveUserOpportunities(opportunities) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(opportunities)
  );
}

// Add one opportunity
export function addOpportunity(opportunity) {
  const opportunities = getUserOpportunities();

  opportunities.push(opportunity);

  saveUserOpportunities(opportunities);
}

// Delete opportunity
export function deleteOpportunity(id) {
  const opportunities = getUserOpportunities().filter(
    (item) => item.id !== id
  );

  saveUserOpportunities(opportunities);
}

// Update opportunity
export function updateOpportunity(updatedOpportunity) {
  const opportunities = getUserOpportunities().map((item) =>
    item.id === updatedOpportunity.id
      ? updatedOpportunity
      : item
  );

  saveUserOpportunities(opportunities);
}