import { Moon, Sun } from "lucide-react";
import type { Theme } from "../hooks/useTheme";

export default function Header({
  theme,
  onToggleTheme,
  pendingCount,
  completedCount,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  pendingCount: number;
  completedCount: number;
}) {
  return (
    <header className="relative z-10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">To-Do</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pending {pendingCount} • Completed {completedCount}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/70 shadow-soft transition hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
}

