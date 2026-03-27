import { CalendarDays, Clock3, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import type { AddTodoInput } from "../hooks/useTodos";

export default function TodoForm({ onAdd }: { onAdd: (input: AddTodoInput) => string }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  });
  const [dueTime, setDueTime] = useState("");
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => title.trim().length > 0 && dueDate.trim().length > 0, [title, dueDate]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    try {
      const id = onAdd({ title, description, dueDate, dueTime });
      // Reset only the content fields; keep due date for convenience.
      setTitle("");
      setDescription("");
      setDueTime("");
      return id;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add task.");
    }
  }

  return (
    <section className="rounded-2xl bg-white/80 p-4 shadow-soft transition dark:bg-slate-900/60 dark:shadow-softDark">
      <form onSubmit={submit} className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight">Add a task</h2>
          <span className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Plus className="h-3.5 w-3.5" />
            Due today gets a reminder
          </span>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">Title</label>
          <input
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300/60 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-50 dark:placeholder:text-slate-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Pay rent"
            maxLength={120}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">
            Description <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            className="min-h-[42px] w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300/60 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-50 dark:placeholder:text-slate-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short notes (optional)"
            maxLength={300}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">Due date</label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="date"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300/60 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-50"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">Due time</label>
            <div className="relative">
              <Clock3 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="time"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300/60 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-50"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                placeholder="09:00"
              />
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              If empty, reminders default to <span className="font-medium text-slate-700 dark:text-slate-200">9:00 AM</span>.
            </p>
          </div>
        </div>

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-900/20 dark:text-red-200">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white shadow-soft transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900"
        >
          <Plus className="h-4 w-4" />
          Add task
        </button>
      </form>
    </section>
  );
}

