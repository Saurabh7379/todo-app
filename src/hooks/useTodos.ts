import { useMemo, useState } from "react";
import type { Todo } from "../types";
import { loadTodosFromLocalStorage, saveTodosToLocalStorage } from "../lib/storage";
import { getDueKey, getDueTimeOrDefault, getDueDateTime } from "../lib/datetime";

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

export type AddTodoInput = {
  title: string;
  description: string;
  dueDate: string;
  dueTime: string; // empty string means not provided
};

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodosFromLocalStorage());

  const pendingCount = useMemo(() => todos.filter((t) => !t.completed).length, [todos]);
  const completedCount = useMemo(() => todos.filter((t) => t.completed).length, [todos]);

  function persist(next: Todo[]) {
    setTodos(next);
    saveTodosToLocalStorage(next);
  }

  function addTodo(input: AddTodoInput) {
    const title = input.title.trim();
    if (!title) throw new Error("Task title cannot be empty.");

    const dueDate = input.dueDate.trim();
    if (!dueDate) throw new Error("Due date is required.");

    const dueTime = (input.dueTime ?? "").trim();
    const due = getDueDateTime(dueDate, dueTime);
    if (!due) throw new Error("Please provide a valid due date.");

    const description = (input.description ?? "").trim();

    const todo: Todo = {
      id: createId(),
      title,
      description,
      dueDate,
      dueTime: dueTime.length > 0 ? dueTime : "",
      completed: false,
      createdAt: new Date().toISOString(),
      lastReminderDueKey: undefined,
      lastReminderSentAt: undefined,
    };

    persist([todo, ...todos]);
    return todo.id;
  }

  function deleteTodo(id: string) {
    persist(todos.filter((t) => t.id !== id));
  }

  function toggleCompleted(id: string) {
    const next = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    persist(next);
  }

  function clearCompleted() {
    persist(todos.filter((t) => !t.completed));
  }

  function markReminderSent(todoId: string, dueDate: string, dueTime?: string) {
    const dueTimeUsed = getDueTimeOrDefault(dueTime);
    const dueKey = getDueKey(dueDate, dueTimeUsed);
    const now = new Date().toISOString();

    const next = todos.map((t) => {
      if (t.id !== todoId) return t;
      return {
        ...t,
        lastReminderDueKey: dueKey,
        lastReminderSentAt: now,
      };
    });

    persist(next);
  }

  return {
    todos,
    pendingCount,
    completedCount,
    addTodo,
    deleteTodo,
    toggleCompleted,
    clearCompleted,
    markReminderSent,
  };
}

