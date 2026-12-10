// Exercise 13: immutable update patterns. Every function returns a NEW array
// and never changes the one it receives.

export const addTask = (tasks, text) => [...tasks, { id: Date.now(), text, done: false }];

export const removeTask = (tasks, id) => tasks.filter((t) => t.id !== id);

export const toggleTask = (tasks, id) =>
  tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));

export const renameTask = (tasks, id, text) =>
  tasks.map((t) => (t.id === id ? { ...t, text } : t));

export const clearCompleted = (tasks) => tasks.filter(({ done }) => !done);