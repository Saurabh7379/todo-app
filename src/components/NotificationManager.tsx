import { useEffect, useMemo, useRef, useState } from "react";
import type { ReminderToast, Todo } from "../types";
import { formatDueForUI, getDueDateTime, isToday } from "../lib/datetime";
import { supportsNotifications } from "../lib/notifications";

export default function NotificationManager({
  todos,
  permission,
  onReminderSent,
  onToast,
}: {
  todos: Todo[];
  permission: NotificationPermission;
  onReminderSent: (todoId: string, dueDate: string, dueTime?: string) => void;
  onToast: (toast: ReminderToast) => void;
}) {
  const timeoutsRef = useRef<Map<string, number>>(new Map());
  const todosRef = useRef<Todo[]>(todos);
  const firedDueKeysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    todosRef.current = todos;
  }, [todos]);

  const todayISO = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  function fireReminder(task: Todo, dueKey: string) {
    const due = getDueDateTime(task.dueDate, task.dueTime);
    if (!due) return;

    // Prevent duplicate reminders in the same render cycle.
    const unique = `${task.id}::${dueKey}`;
    if (firedDueKeysRef.current.has(unique)) return;

    // Check again against latest state.
    const latest = todosRef.current.find((t) => t.id === task.id);
    if (!latest || latest.completed) return;
    if (latest.lastReminderDueKey === dueKey) return;

    firedDueKeysRef.current.add(unique);

    const dueUi = formatDueForUI(task.dueDate, task.dueTime);
    onToast({
      id: unique,
      title: `Complete: ${task.title}`,
      message: dueUi.fullLabel,
    });

    onReminderSent(task.id, task.dueDate, task.dueTime);

    if (supportsNotifications() && permission === "granted") {
      try {
        // `tag` helps avoid stacking many identical notifications.
        new Notification("To-Do Reminder", {
          body: `${task.title}\nDue: ${dueUi.fullLabel}`,
          tag: `todo-mobile-${dueKey}`,
        });
      } catch {
        // If the environment blocks notifications, we still keep the in-app reminder.
      }
    }
  }

  useEffect(() => {
    // Clear and reschedule whenever the tasks or notification permission changes.
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current.clear();
    firedDueKeysRef.current = new Set();

    const nowMs = Date.now();

    const incomplete = todos.filter((t) => !t.completed);
    incomplete.forEach((task) => {
      const due = getDueDateTime(task.dueDate, task.dueTime);
      if (!due) return;

      const dueKey = due.dueKey;
      if (task.lastReminderDueKey === dueKey) return;

      const dueMs = due.dueMs;
      const dueToday = isToday(task.dueDate) || task.dueDate === todayISO;

      if (dueMs <= nowMs) {
        // If the app is opened late on the same due date, still notify once.
        if (dueToday) {
          fireReminder(task, dueKey);
        }
        return;
      }

      const delay = dueMs - nowMs;
      const timeoutKey = `${task.id}::${dueKey}`;

      const timeoutId = window.setTimeout(() => {
        const latestTask = todosRef.current.find((t) => t.id === task.id);
        if (!latestTask) return;
        const latestDue = getDueDateTime(latestTask.dueDate, latestTask.dueTime);
        if (!latestDue) return;
        if (latestDue.dueKey !== dueKey) return;
        fireReminder(latestTask, dueKey);
      }, delay);

      timeoutsRef.current.set(timeoutKey, timeoutId);
    });

    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos, permission]);

  return null;
}

