import type { Todo } from "../types";
import { formatDueForUI, getDueDateTime, isToday, isOverdue } from "./datetime";

export type DueInfo = ReturnType<typeof formatDueForUI> & {
  dueMs: number;
  isOverdue: boolean;
  isDueToday: boolean;
};

export function getTodoDueInfo(todo: Todo, nowMs: number): DueInfo | null {
  const due = getDueDateTime(todo.dueDate, todo.dueTime);
  if (!due) return null;
  return {
    ...formatDueForUI(todo.dueDate, todo.dueTime),
    dueMs: due.dueMs,
    isOverdue: todo.completed ? false : isOverdue(nowMs, due.dueMs),
    isDueToday: isToday(todo.dueDate),
  };
}

export function sortTodosByNearestDue(todos: Todo[]): Todo[] {
  const nowMs = Date.now();
  return [...todos].sort((a, b) => {
    const da = getDueDateTime(a.dueDate, a.dueTime)?.dueMs ?? nowMs + Number.MAX_SAFE_INTEGER;
    const db = getDueDateTime(b.dueDate, b.dueTime)?.dueMs ?? nowMs + Number.MAX_SAFE_INTEGER;
    if (da !== db) return da - db;
    // Tiebreak: oldest created first for stable ordering.
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
}

