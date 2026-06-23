"use client";

import { Assignment } from "@/lib/types";
import { daysUntil, formatDue } from "@/lib/date";
import { tint } from "@/lib/subjects";
import { CheckIcon, FlagIcon } from "./Icons";

interface Props {
  assignment: Assignment;
  color: string;
  todayISO: string;
  onToggle: (id: string) => void;
  onEdit: (a: Assignment) => void;
}

export function AssignmentItem({
  assignment,
  color,
  todayISO,
  onToggle,
  onEdit,
}: Props) {
  const { id, title, subject, dueDate, notes, priority, done } = assignment;
  const diff = daysUntil(dueDate, todayISO);
  const dueColor = done
    ? undefined
    : diff < 0
      ? "#ef4444"
      : diff === 0
        ? "#d97706"
        : undefined;

  return (
    <li className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-3 shadow-sm">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-label={done ? "Mark as not done" : "Mark as done"}
        aria-pressed={done}
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          done
            ? "border-primary bg-primary text-primary-fg"
            : "border-border text-transparent hover:border-primary"
        }`}
      >
        <CheckIcon className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => onEdit(assignment)}
        className="min-w-0 flex-1 text-left focus-visible:outline-none"
      >
        <div className="flex flex-wrap items-center gap-2">
          {subject && (
            <span
              className="rounded-full px-2 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: tint(color), color }}
            >
              {subject}
            </span>
          )}
          {priority === "high" && !done && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#ef4444]">
              <FlagIcon className="h-3.5 w-3.5" /> High
            </span>
          )}
        </div>
        <p
          className={`mt-1 font-medium leading-snug ${
            done ? "text-muted line-through" : "text-text"
          }`}
        >
          {title}
        </p>
        {notes && (
          <p className="mt-0.5 line-clamp-1 text-sm text-muted">{notes}</p>
        )}
      </button>

      <span
        className={`mt-0.5 shrink-0 text-sm font-medium ${
          dueColor ? "" : "text-muted"
        }`}
        style={dueColor ? { color: dueColor } : undefined}
      >
        {formatDue(dueDate, todayISO)}
      </span>
    </li>
  );
}
