"use client";

import { useMemo, useState } from "react";
import { useAssignments } from "@/hooks/useAssignments";
import { Assignment, AssignmentInput } from "@/lib/types";
import { bucketFor, todayISO } from "@/lib/date";
import { Header } from "@/components/Header";
import { SubjectFilter } from "@/components/SubjectFilter";
import { AssignmentList } from "@/components/AssignmentList";
import { AssignmentForm } from "@/components/AssignmentForm";
import { PlusIcon } from "@/components/Icons";

export default function Home() {
  const {
    assignments,
    subjectColors,
    subjects,
    hydrated,
    addAssignment,
    updateAssignment,
    removeAssignment,
    toggleDone,
    setSubjectColor,
  } = useAssignments();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Assignment | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [showDone, setShowDone] = useState(false);

  const today = todayISO();

  const visible = useMemo(
    () =>
      filter ? assignments.filter((a) => a.subject === filter) : assignments,
    [assignments, filter]
  );

  const { overdueCount, todayCount, doneCount } = useMemo(() => {
    let overdue = 0;
    let due = 0;
    let done = 0;
    for (const a of assignments) {
      if (a.done) {
        done++;
        continue;
      }
      const bucket = bucketFor(a.dueDate, today);
      if (bucket === "overdue") overdue++;
      else if (bucket === "today") due++;
    }
    return { overdueCount: overdue, todayCount: due, doneCount: done };
  }, [assignments, today]);

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(a: Assignment) {
    setEditing(a);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditing(null);
  }

  function handleSubmit(input: AssignmentInput, color: string) {
    if (editing) updateAssignment(editing.id, input);
    else addAssignment(input);
    if (input.subject.trim()) setSubjectColor(input.subject, color);
  }

  const hasAny = assignments.length > 0;
  const visibleHasAny = visible.some((a) => showDone || !a.done);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:py-10">
      <Header
        overdueCount={overdueCount}
        todayCount={todayCount}
        onAdd={openAdd}
      />

      {hydrated && hasAny && (
        <SubjectFilter
          subjects={subjects}
          subjectColors={subjectColors}
          active={filter}
          onChange={setFilter}
          showDone={showDone}
          onToggleDone={() => setShowDone((s) => !s)}
          doneCount={doneCount}
        />
      )}

      {!hydrated ? null : !hasAny ? (
        <EmptyState onAdd={openAdd} />
      ) : !visibleHasAny ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted">
          Nothing to show{filter ? ` for ${filter}` : ""}
          {showDone ? "." : " — you're all done here. 🎉"}
        </p>
      ) : (
        <AssignmentList
          assignments={visible}
          subjectColors={subjectColors}
          todayISO={today}
          showDone={showDone}
          onToggle={toggleDone}
          onEdit={openEdit}
        />
      )}

      {formOpen && (
        <AssignmentForm
          initial={editing}
          subjects={subjects}
          subjectColors={subjectColors}
          onSubmit={handleSubmit}
          onClose={closeForm}
          onDelete={removeAssignment}
        />
      )}
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-border px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H18a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6.5A1.5 1.5 0 0 0 5 20.5z" />
          <path d="M9 11l2 2 4-4" />
        </svg>
      </span>
      <h2 className="mt-4 text-lg font-bold">No homework yet</h2>
      <p className="mt-1 max-w-xs text-sm text-muted">
        Add your first assignment and Homeroom will sort everything by what&rsquo;s
        due next.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg shadow-sm transition hover:brightness-110 active:scale-95"
      >
        <PlusIcon className="h-4 w-4" /> Add assignment
      </button>
    </div>
  );
}
