import { CalendarCheck2, ListTodo } from "lucide-react";

export default function EmptyState({ filter }: { filter: "all" | "pending" | "completed" }) {
  const title =
    filter === "completed"
      ? "No completed tasks yet"
      : filter === "pending"
        ? "No pending tasks"
        : "No tasks yet";
  const subtitle =
    filter === "completed"
      ? "When you mark a task complete, it will show up here."
      : "Add your first task above. You’ll get an in-app reminder and browser notification (when allowed).";

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-white/70 p-8 text-center shadow-soft transition dark:bg-slate-900/50 dark:shadow-softDark">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
        {filter === "completed" ? <CalendarCheck2 className="h-7 w-7" /> : <ListTodo className="h-7 w-7" />}
      </div>
      <h3 className="mt-4 text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-[22rem] text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
    </div>
  );
}

