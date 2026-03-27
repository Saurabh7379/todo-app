import { useEffect, useMemo, useState } from "react";
import type { TodoFilter, ReminderToast as ReminderToastType } from "./types";
import { sortTodosByNearestDue } from "./lib/todoUtils";
import { useTodos } from "./hooks/useTodos";
import { useTheme } from "./hooks/useTheme";
import { useNotificationPermission } from "./hooks/useNotificationPermission";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import FilterTabs from "./components/FilterTabs";
import TodoList from "./components/TodoList";
import EmptyState from "./components/EmptyState";
import ConfirmDialog from "./components/ConfirmDialog";
import NotificationManager from "./components/NotificationManager";
import ReminderToast from "./components/ReminderToast";

export default function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const { permission, requestPermissionIfNeeded } = useNotificationPermission();
  const todosApi = useTodos();

  const [filter, setFilter] = useState<TodoFilter>("all");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [toast, setToast] = useState<ReminderToastType | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Update "overdue" UI occasionally without spamming renders.
  useEffect(() => {
    const t = window.setInterval(() => setNowMs(Date.now()), 20_000);
    return () => window.clearInterval(t);
  }, []);

  const sortedTodos = useMemo(() => sortTodosByNearestDue(todosApi.todos), [todosApi.todos]);

  const visibleTodos = useMemo(() => {
    if (filter === "all") return sortedTodos;
    if (filter === "pending") return sortedTodos.filter((t) => !t.completed);
    return sortedTodos.filter((t) => t.completed);
  }, [filter, sortedTodos]);

  const allCount = todosApi.todos.length;
  const pendingCount = todosApi.pendingCount;
  const completedCount = todosApi.completedCount;

  function handleAdd(input: { title: string; description: string; dueDate: string; dueTime: string }) {
    const id = todosApi.addTodo(input);
    setRecentlyAddedId(id);
    requestPermissionIfNeeded().catch(() => {
      // Permission denied or unsupported: reminders still appear in-app.
    });
    return id;
  }

  function openDeleteConfirm(id: string) {
    setPendingDeleteId(id);
    setDeleteConfirmOpen(true);
  }

  function cancelDelete() {
    setDeleteConfirmOpen(false);
    setPendingDeleteId(null);
  }

  function confirmDelete() {
    if (!pendingDeleteId) return;
    const id = pendingDeleteId;
    setDeleteConfirmOpen(false);
    setPendingDeleteId(null);
    setDeletingId(id);

    window.setTimeout(() => {
      todosApi.deleteTodo(id);
      setDeletingId(null);
    }, 190);
  }

  const activeToast = toast;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto w-full max-w-md px-4 pb-10 pt-5 sm:pt-7">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          pendingCount={pendingCount}
          completedCount={completedCount}
        />

        <div className="mt-5 space-y-4">
          <TodoForm onAdd={handleAdd} />

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <FilterTabs
                value={filter}
                onChange={setFilter}
                allCount={allCount}
                pendingCount={pendingCount}
                completedCount={completedCount}
              />

              {completedCount > 0 ? (
                <button
                  type="button"
                  onClick={todosApi.clearCompleted}
                  className="hidden h-10 items-center rounded-xl border border-slate-200 bg-white/60 px-3 text-sm font-semibold text-slate-700 shadow-soft transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200 sm:inline-flex"
                >
                  Clear completed
                </button>
              ) : null}
            </div>

            {visibleTodos.length === 0 ? (
              <EmptyState filter={filter} />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 sm:hidden">
                  {completedCount > 0 ? (
                    <button
                      type="button"
                      onClick={todosApi.clearCompleted}
                      className="h-10 flex-1 rounded-xl border border-slate-200 bg-white/60 text-sm font-semibold text-slate-700 shadow-soft transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200"
                    >
                      Clear completed
                    </button>
                  ) : null}
                </div>

                <TodoList
                  todos={visibleTodos}
                  nowMs={nowMs}
                  onToggleCompleted={todosApi.toggleCompleted}
                  onRequestDelete={openDeleteConfirm}
                  deletingId={deletingId}
                  animateInId={recentlyAddedId}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <NotificationManager
        todos={todosApi.todos}
        permission={permission}
        onReminderSent={todosApi.markReminderSent}
        onToast={(t) => setToast(t)}
      />

      <ReminderToast toast={activeToast} onDismiss={() => setToast(null)} />

      <ConfirmDialog
        open={deleteConfirmOpen}
        title="Delete task?"
        message="This will remove the task from your list."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

