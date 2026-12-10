// Exercise 13: storage functions moved into their own module.
const STORAGE_KEY = "week05-todos";

export function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return []; // storage blocked or data broken → start empty
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // storage unavailable (e.g. private mode), so the app still works without saving
  }
}