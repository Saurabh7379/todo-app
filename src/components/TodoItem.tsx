import { CheckCircle2, Clock3, Trash2 } from "lucide-react";
import type { Todo } from "../types";
import { getTodoDueInfo } from "../lib/todoUtils";

export default function TodoItem({
  todo,
  nowMs,
  onToggleCompleted,
  onRequestDelete,
  animateIn,
  deleting,
}: {
  todo: Todo;
  nowMs: number;
  onToggleCompleted: (id: string) => void;
  onRequestDelete: (id: string) => void;
  animateIn?: boolean;
  deleting?: boolean;
}) {
  const dueInfo = getTodoDueInfo(todo, nowMs);
  const isCompleted = todo.completed;
  const isOverdue = !!dueInfo?.isOverdue;

  const badgeLabel = isCompleted ? "Completed" : isOverdue ? "Overdue" : "Pending";

  const badgeClass = isCompleted
    ? "bg-emerald-600/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-400/20"
    : isOverdue
      ? "bg-red-600/10 text-red-700 dark:bg-red-400/15 dark:text-red-300 border-red-200/60 dark:border-red-400/20"
      : "bg-sky-600/10 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300 border-sky-200/60 dark:border-sky-400/20";

  return (
    <article
      className={[
        "todo-card relative rounded-2xl border bg-white/80 p-4 shadow-soft transition dark:bg-slate-900/40 dark:shadow-softDark",
        isCompleted ? "opacity-70" : "",
        isOverdue ? "border-red-200/70 dark:border-red-500/30" : "border-slate-200/80 dark:border-slate-800/70",
        animateIn ? "todo-animate-in" : "",
        deleting ? "todo-animate-delete pointer-events-none scale-[0.99] opacity-60" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={["inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold", badgeClass].join(" ")}>
              {badgeLabel}
            </span>
            {!isCompleted && dueInfo?.isDueToday ? (
              <span className="inline-flex items-center rounded-full bg-amber-400/10 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-300/15 dark:text-amber-200">
                Today
              </span>
            ) : null}
          </div>

          <h3 className={["mt-3 text-base font-semibold tracking-tight", isCompleted ? "line-through decoration-slate-400" : ""].join(" ")}>
            {todo.title}
          </h3>
          {todo.description ? <p className={["mt-1 text-sm text-slate-600 dark:text-slate-300", isCompleted ? "opacity-90" : ""].join(" ")}>{todo.description}</p> : null}

          {dueInfo ? (
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <Clock3 className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <span className="font-medium">{dueInfo.fullLabel}</span>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={() => onToggleCompleted(todo.id)}
            className={[
              "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition",
              isCompleted
                ? "border-emerald-200/80 bg-emerald-600/15 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-200"
                : "border-slate-200 bg-white/60 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/55",
            ].join(" ")}
            aria-pressed={isCompleted}
            aria-label={isCompleted ? "Mark as pending" : "Mark as completed"}
          >
            <CheckCircle2 className={["h-5 w-5 transition", isCompleted ? "opacity-100" : "opacity-75"].join(" ")} />
          </button>

          <button
            type="button"
            onClick={() => onRequestDelete(todo.id)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/60 text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/55"
            aria-label="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

