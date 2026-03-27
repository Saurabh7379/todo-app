import type { Todo } from "../types";

const TODOS_KEY = "todo-mobile.todos.v1";

export function loadTodosFromLocalStorage(): Todo[] {
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Todo[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((t) => typeof t?.id === "string" && typeof t?.title === "string");
  } catch {
    return [];
  }
}

export function saveTodosToLocalStorage(todos: Todo[]) {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch {
    // Ignore quota/storage errors; the UI can still function in-memory.
  }
}

