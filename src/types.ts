export type TodoFilter = "all" | "pending" | "completed";

export type Todo = {
  id: string;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // HH:mm (optional, empty string when not provided)
  completed: boolean;
  createdAt: string; // ISO string

  // Reminder bookkeeping to avoid duplicate notifications.
  lastReminderDueKey?: string; // `${dueDate}|${dueTimeOrDefault}`
  lastReminderSentAt?: string; // ISO string
};

export type ReminderToast = {
  id: string;
  title: string;
  message?: string;
};

