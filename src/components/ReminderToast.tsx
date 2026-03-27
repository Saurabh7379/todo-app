import { BellRing } from "lucide-react";
import { useEffect } from "react";
import type { ReminderToast } from "../types";

export default function ReminderToast({
  toast,
  onDismiss,
  durationMs = 5200,
}: {
  toast: ReminderToast | null;
  onDismiss: () => void;
  durationMs?: number;
}) {
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(onDismiss, durationMs);
    return () => window.clearTimeout(t);
  }, [toast, durationMs, onDismiss]);

  if (!toast) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center p-2 sm:bottom-6">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-softDark">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
            <BellRing className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-tight">{toast.title}</p>
            {toast.message ? <p className="mt-1 text-xs text-white/80">{toast.message}</p> : null}
          </div>
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Dismiss reminder"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

