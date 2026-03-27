import type { TodoFilter } from "../types";

export default function FilterTabs({
  value,
  onChange,
  allCount,
  pendingCount,
  completedCount,
}: {
  value: TodoFilter;
  onChange: (next: TodoFilter) => void;
  allCount: number;
  pendingCount: number;
  completedCount: number;
}) {
  const tabs: Array<{ key: TodoFilter; label: string; count: number }> = [
    { key: "all", label: "All", count: allCount },
    { key: "pending", label: "Pending", count: pendingCount },
    { key: "completed", label: "Completed", count: completedCount },
  ];

  return (
    <nav className="flex gap-2 rounded-2xl bg-white/70 p-2 shadow-soft transition dark:bg-slate-900/50 dark:shadow-softDark">
      {tabs.map((t) => {
        const active = value === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            className={[
              "flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition",
              active
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
            ].join(" ")}
            aria-pressed={active}
          >
            <span className="truncate">{t.label}</span>
            <span className={active ? "text-white/90" : "text-slate-500 dark:text-slate-400"}>{t.count}</span>
          </button>
        );
      })}
    </nav>
  );
}

