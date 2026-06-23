export type Bucket = "overdue" | "today" | "tomorrow" | "week" | "later";

export const BUCKETS: { key: Bucket; label: string }[] = [
  { key: "overdue", label: "Overdue" },
  { key: "today", label: "Due today" },
  { key: "tomorrow", label: "Tomorrow" },
  { key: "week", label: "This week" },
  { key: "later", label: "Later" },
];

/** Today as a local `yyyy-mm-dd` string. */
export function todayISO(): string {
  return toISODate(new Date());
}

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parse a `yyyy-mm-dd` string into a local Date at midnight. */
function parseISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

/** Whole days from `today` until `due` (negative = overdue). */
export function daysUntil(dueISO: string, todayISO: string): number {
  const ms = parseISO(dueISO).getTime() - parseISO(todayISO).getTime();
  return Math.round(ms / 86_400_000);
}

export function bucketFor(dueISO: string, todayISO: string): Bucket {
  const diff = daysUntil(dueISO, todayISO);
  if (diff < 0) return "overdue";
  if (diff === 0) return "today";
  if (diff === 1) return "tomorrow";
  if (diff <= 7) return "week";
  return "later";
}

/** Human label for a due date, relative to today. */
export function formatDue(dueISO: string, todayISO: string): string {
  const diff = daysUntil(dueISO, todayISO);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  if (diff < 0) return `${Math.abs(diff)} days ago`;
  if (diff <= 7) {
    return parseISO(dueISO).toLocaleDateString(undefined, { weekday: "long" });
  }
  return parseISO(dueISO).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}
