const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

/**
 * Sends an idea to the backend and returns the review.
 * Expected backend response:
 * {
 *   originality: 0,
 *   feasibility: 0,
 *   potential: 0,
 *   verdict: "...",
 *   strengths: ["...", "..."],
 *   improvements: ["...", "..."],
 *   nextSteps: ["...", "..."],
 *   followUpQuestions: []
 * }
 */
export async function reviewIdea(idea, answers = []) {
  const response = await fetch(`${API_URL}/api/review`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idea, answers }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || data.message || "Could not review the idea. Please try again.");
  }

  return data;
}

/**
 * Sends the original idea and review to the backend for an improved version.
 * Expected response: { improvedIdea: "..." }
 */
export async function improveIdea(idea, review) {
  const response = await fetch(`${API_URL}/api/improve`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idea, review }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || data.message || "Could not improve the idea. Please try again.");
  }

  return data;
}