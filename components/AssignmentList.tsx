"use client";

import { Assignment, PRIORITY_RANK } from "@/lib/types";
import { Bucket, BUCKETS, bucketFor } from "@/lib/date";
import { colorFor } from "@/lib/subjects";
import { AssignmentItem } from "./AssignmentItem";

interface Props {
  assignments: Assignment[]; // already subject-filtered
  subjectColors: Record<string, string>;
  todayISO: string;
  showDone: boolean;
  onToggle: (id: string) => void;
  onEdit: (a: Assignment) => void;
}

function byDueThenPriority(a: Assignment, b: Assignment): number {
  if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
  if (PRIORITY_RANK[a.priority] !== PRIORITY_RANK[b.priority]) {
    return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
  }
  return a.createdAt < b.createdAt ? -1 : 1;
}

export function AssignmentList({
  assignments,
  subjectColors,
  todayISO,
  showDone,
  onToggle,
  onEdit,
}: Props) {
  const active = assignments.filter((a) => !a.done);
  const done = assignments.filter((a) => a.done);

  const groups = new Map<Bucket, Assignment[]>();
  for (const a of active) {
    const key = bucketFor(a.dueDate, todayISO);
    const arr = groups.get(key) ?? [];
    arr.push(a);
    groups.set(key, arr);
  }

  return (
    <div className="space-y-6">
      {BUCKETS.map(({ key, label }) => {
        const items = groups.get(key);
        if (!items || items.length === 0) return null;
        items.sort(byDueThenPriority);
        return (
          <section key={key}>
            <GroupHeading label={label} count={items.length} bucket={key} />
            <ul className="space-y-2">
              {items.map((a) => (
                <AssignmentItem
                  key={a.id}
                  assignment={a}
                  color={colorFor(a.subject, subjectColors)}
                  todayISO={todayISO}
                  onToggle={onToggle}
                  onEdit={onEdit}
                />
              ))}
            </ul>
          </section>
        );
      })}

      {showDone && done.length > 0 && (
        <section>
          <GroupHeading label="Done" count={done.length} bucket="done" />
          <ul className="space-y-2 opacity-65">
            {[...done]
              .sort((a, b) => (a.dueDate > b.dueDate ? -1 : 1))
              .map((a) => (
                <AssignmentItem
                  key={a.id}
                  assignment={a}
                  color={colorFor(a.subject, subjectColors)}
                  todayISO={todayISO}
                  onToggle={onToggle}
                  onEdit={onEdit}
                />
              ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function GroupHeading({
  label,
  count,
  bucket,
}: {
  label: string;
  count: number;
  bucket: Bucket | "done";
}) {
  const dot =
    bucket === "overdue" ? "#ef4444" : bucket === "today" ? "#d97706" : undefined;
  return (
    <h2 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
      {dot && (
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: dot }}
        />
      )}
      {label}
      <span className="font-normal opacity-70">{count}</span>
    </h2>
  );
}
