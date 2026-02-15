const KEY = "review_history";

export function saveToLocalStorage(review) {
  const existing = getHistory();
  const updated = [
    { id: Date.now(), timestamp: new Date().toLocaleString(), ...review },
    ...existing,
  ].slice(0, 5);

  localStorage.setItem(KEY, JSON.stringify(updated));
}

export function getHistory() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export function clearHistory() {
  localStorage.removeItem(KEY);
}