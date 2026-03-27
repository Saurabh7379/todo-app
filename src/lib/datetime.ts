const DEFAULT_DUE_TIME = "09:00";

export function getDueTimeOrDefault(dueTime: string | undefined | null) {
  const t = (dueTime ?? "").trim();
  return t.length > 0 ? t : DEFAULT_DUE_TIME;
}

export function getDueKey(dueDate: string, dueTime: string) {
  return `${dueDate}|${dueTime}`;
}

export function parseLocalDateISO(dueDate: string) {
  // Expects `YYYY-MM-DD`. We avoid UTC parsing to keep local scheduling consistent.
  const [y, m, d] = dueDate.split("-").map((v) => Number(v));
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function getDueDateTime(dueDate: string, dueTime?: string) {
  const timeUsed = getDueTimeOrDefault(dueTime);
  const dueDateObj = parseLocalDateISO(dueDate);
  if (!dueDateObj) return null;

  // Date parsing without a timezone is interpreted as local time in modern browsers.
  const dateTime = new Date(`${dueDate}T${timeUsed}`);
  if (Number.isNaN(dateTime.getTime())) return null;

  return {
    dueDateTime: dateTime,
    dueMs: dateTime.getTime(),
    dueKey: getDueKey(dueDate, timeUsed),
    timeUsed,
  };
}

export function getLocalTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isToday(dueDate: string) {
  return dueDate === getLocalTodayISO();
}

export function isOverdue(nowMs: number, dueMs: number) {
  return nowMs > dueMs;
}

export function formatTime12h(timeHHmm: string) {
  const [hhStr, mmStr] = timeHHmm.split(":");
  const hh = Number(hhStr);
  const mm = Number(mmStr);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return timeHHmm;

  const ampm = hh >= 12 ? "PM" : "AM";
  const normalized = hh % 12 === 0 ? 12 : hh % 12;
  return `${normalized}:${String(mm).padStart(2, "0")} ${ampm}`;
}

export function formatDueDateForUI(dueDate: string) {
  const parsed = parseLocalDateISO(dueDate);
  if (!parsed) return dueDate;
  return parsed.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatDueForUI(dueDate: string, dueTime?: string) {
  const due = getDueDateTime(dueDate, dueTime);
  if (!due) return { dateLabel: dueDate, timeLabel: dueTime ?? "" };

  return {
    dateLabel: formatDueDateForUI(dueDate),
    timeLabel: formatTime12h(due.timeUsed),
    fullLabel: `${formatDueDateForUI(dueDate)} • ${formatTime12h(due.timeUsed)}`,
    timeUsed: due.timeUsed,
  };
}

export function getDueTimeDefaultUsed(dueTime?: string) {
  return getDueTimeOrDefault(dueTime);
}

