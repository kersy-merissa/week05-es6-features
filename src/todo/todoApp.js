// Exercise 13: the To-Do app, refactored with ES6+ features.
import { loadTasks, saveTasks } from "./storage.js";
import { addTask, removeTask, toggleTask, renameTask, clearCompleted } from "./tasks.js";
import { pluralize } from "../utils/format.js";

export function setupTodoApp() {
  const form = document.querySelector("#todo-form");
  const input = document.querySelector("#todo-input");
  const list = document.querySelector("#todo-list");
  const countEl = document.querySelector("#todo-count");
  const clearBtn = document.querySelector("#clear-completed");

  let tasks = loadTasks();

  // One place that replaces the state, saves it and re-renders.
  const update = (newTasks) => {
    tasks = newTasks;
    saveTasks(tasks);
    render();
  };

  // Builds one task row. textContent keeps user-typed text safe (no innerHTML).
  function createTaskItem({ id, text, done }) {
    const li = document.createElement("li");
    li.dataset.id = id;
    li.className = "flex items-center gap-3 rounded-lg border p-3";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = done;
    checkbox.dataset.action = "toggle";
    checkbox.className = "h-4 w-4";
    checkbox.setAttribute("aria-label", `Mark "${text}" as ${done ? "not done" : "done"}`);

    const label = document.createElement("span");
    label.textContent = text;
    label.className = `flex-1 ${done ? "text-slate-400 line-through" : ""}`;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.dataset.action = "rename";
    editBtn.className = "rounded border px-2 py-1 text-sm hover:bg-slate-100";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.action = "remove";
    deleteBtn.className = "rounded border border-red-200 px-2 py-1 text-sm text-red-600 hover:bg-red-50";

    li.append(checkbox, label, editBtn, deleteBtn);
    return li;
  }

  function render() {
    if (tasks.length === 0) {
      const empty = document.createElement("li");
      empty.className = "rounded-lg border border-dashed p-4 text-center text-slate-500";
      empty.textContent = "No tasks yet. Add one above!";
      list.replaceChildren(empty);
    } else {
      list.replaceChildren(...tasks.map(createTaskItem));
    }

    const left = tasks.filter(({ done }) => !done).length;
    countEl.textContent = `${pluralize(left, "task")} left`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    update(addTask(tasks, text));
    form.reset();
    input.focus();
  });

  // Event delegation: one listener handles every row's buttons.
  list.addEventListener("click", (event) => {
    const { action } = event.target.dataset;
    const row = event.target.closest("li[data-id]");
    if (!action || !row) return;

    const id = Number(row.dataset.id);

    if (action === "toggle") update(toggleTask(tasks, id));
    if (action === "remove") update(removeTask(tasks, id));
    if (action === "rename") {
      const current = tasks.find((t) => t.id === id);
      const text = prompt("Rename task:", current?.text ?? "")?.trim();
      if (text) update(renameTask(tasks, id, text));
    }
  });

  clearBtn.addEventListener("click", () => update(clearCompleted(tasks)));

  render();
}