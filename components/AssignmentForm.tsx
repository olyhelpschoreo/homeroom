"use client";

import { useEffect, useRef, useState } from "react";
import { Assignment, AssignmentInput, Priority } from "@/lib/types";
import { todayISO } from "@/lib/date";
import { PALETTE, colorFor } from "@/lib/subjects";
import { CloseIcon, TrashIcon } from "./Icons";

interface Props {
  initial: Assignment | null;
  subjects: string[];
  subjectColors: Record<string, string>;
  onSubmit: (input: AssignmentInput, color: string) => void;
  onClose: () => void;
  onDelete?: (id: string) => void;
}

const PRIORITIES: Priority[] = ["low", "normal", "high"];

export function AssignmentForm({
  initial,
  subjects,
  subjectColors,
  onSubmit,
  onClose,
  onDelete,
}: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [subject, setSubject] = useState(initial?.subject ?? "");
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? todayISO());
  const [priority, setPriority] = useState<Priority>(
    initial?.priority ?? "normal"
  );
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [color, setColor] = useState(() =>
    colorFor(initial?.subject ?? "", subjectColors)
  );
  const [colorTouched, setColorTouched] = useState(false);
  const [error, setError] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  // Track the subject's color until the user explicitly picks a swatch.
  useEffect(() => {
    if (!colorTouched) setColor(colorFor(subject, subjectColors));
  }, [subject, subjectColors, colorTouched]);

  // Focus the title field on open; close on Escape.
  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !dueDate) {
      setError(true);
      titleRef.current?.focus();
      return;
    }
    onSubmit({ title, subject, dueDate, notes, priority }, color);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-label={initial ? "Edit assignment" : "New assignment"}
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-surface p-5 shadow-2xl sm:rounded-3xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {initial ? "Edit assignment" : "New assignment"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-text"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-4">
          <Field label="What's due?">
            <input
              ref={titleRef}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError(false);
              }}
              placeholder="e.g. Chapter 4 math problems"
              className={inputCls(error && !title.trim())}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Subject">
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Math"
                list="subject-options"
                className={inputCls(false)}
              />
              <datalist id="subject-options">
                {subjects.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </Field>
            <Field label="Due date">
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={inputCls(false)}
              />
            </Field>
          </div>

          <Field label="Color">
            <div className="flex flex-wrap gap-2">
              {PALETTE.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setColor(c);
                    setColorTouched(true);
                  }}
                  aria-label={`Use color ${c}`}
                  className={`h-7 w-7 rounded-full transition-transform hover:scale-110 focus-visible:outline-none ${
                    color === c
                      ? "ring-2 ring-text ring-offset-2 ring-offset-surface"
                      : ""
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </Field>

          <Field label="Priority">
            <div className="grid grid-cols-3 gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`rounded-xl border px-3 py-2 text-sm font-medium capitalize transition-colors ${
                    priority === p
                      ? "border-transparent bg-primary text-primary-fg"
                      : "border-border bg-surface text-text hover:bg-surface-2"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Notes (optional)">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Page numbers, instructions, links…"
              className={`${inputCls(false)} resize-none`}
            />
          </Field>
        </div>

        <div className="mt-5 flex items-center gap-2">
          {initial && onDelete && (
            <button
              type="button"
              onClick={() => {
                onDelete(initial.id);
                onClose();
              }}
              className="grid h-11 w-11 place-items-center rounded-xl border border-border text-[#ef4444] transition-colors hover:bg-[#ef4444]/10"
              aria-label="Delete assignment"
            >
              <TrashIcon />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-xl px-4 py-2.5 text-sm font-semibold text-muted hover:text-text"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg shadow-sm transition hover:brightness-110 active:scale-95"
          >
            {initial ? "Save" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

function inputCls(invalid: boolean): string {
  return `w-full rounded-xl border bg-bg px-3 py-2.5 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30 ${
    invalid ? "border-[#ef4444]" : "border-border"
  }`;
}
