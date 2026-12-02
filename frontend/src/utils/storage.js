const HISTORY_KEY = "bright-idea-reviews";

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveReview(review) {
  const history = getHistory();

  // Keep the most recent 30 reviews.
  const updatedHistory = [review, ...history.filter((item) => item.id !== review.id)].slice(
    0,
    30,
  );

  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  return updatedHistory;
}

export function deleteReview(id) {
  const updatedHistory = getHistory().filter((item) => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  return updatedHistory;
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}