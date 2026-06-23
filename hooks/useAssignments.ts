"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Assignment, AssignmentInput } from "@/lib/types";
import { loadStore, saveStore } from "@/lib/storage";

export function useAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [subjectColors, setSubjectColors] = useState<Record<string, string>>({});
  const [hydrated, setHydrated] = useState(false);

  // Load once on mount (client only) to avoid SSR hydration mismatches.
  useEffect(() => {
    const store = loadStore();
    setAssignments(store.assignments);
    setSubjectColors(store.subjectColors);
    setHydrated(true);
  }, []);

  // Persist whenever data changes (but not before the initial load).
  useEffect(() => {
    if (!hydrated) return;
    saveStore({ assignments, subjectColors });
  }, [assignments, subjectColors, hydrated]);

  const addAssignment = useCallback((input: AssignmentInput) => {
    setAssignments((prev) => [
      ...prev,
      {
        ...input,
        title: input.title.trim(),
        subject: input.subject.trim(),
        notes: input.notes?.trim() || undefined,
        id: crypto.randomUUID(),
        done: false,
        createdAt: new Date().toISOString(),
      },
    ]);
  }, []);

  const updateAssignment = useCallback(
    (id: string, patch: Partial<AssignmentInput>) => {
      setAssignments((prev) =>
        prev.map((a) =>
          a.id === id
            ? {
                ...a,
                ...patch,
                title: patch.title?.trim() ?? a.title,
                subject: patch.subject?.trim() ?? a.subject,
                notes:
                  patch.notes !== undefined
                    ? patch.notes.trim() || undefined
                    : a.notes,
              }
            : a
        )
      );
    },
    []
  );

  const removeAssignment = useCallback((id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const toggleDone = useCallback((id: string) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, done: !a.done } : a))
    );
  }, []);

  const setSubjectColor = useCallback((subject: string, color: string) => {
    const key = subject.trim().toLowerCase();
    if (!key) return;
    setSubjectColors((prev) => ({ ...prev, [key]: color }));
  }, []);

  const subjects = useMemo(
    () =>
      Array.from(new Set(assignments.map((a) => a.subject).filter(Boolean))).sort(
        (a, b) => a.localeCompare(b)
      ),
    [assignments]
  );

  return {
    assignments,
    subjectColors,
    subjects,
    hydrated,
    addAssignment,
    updateAssignment,
    removeAssignment,
    toggleDone,
    setSubjectColor,
  };
}
