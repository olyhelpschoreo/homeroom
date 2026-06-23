"use client";

import { colorFor } from "@/lib/subjects";

interface SubjectFilterProps {
  subjects: string[];
  subjectColors: Record<string, string>;
  active: string | null;
  onChange: (subject: string | null) => void;
  showDone: boolean;
  onToggleDone: () => void;
  doneCount: number;
}

export function SubjectFilter({
  subjects,
  subjectColors,
  active,
  onChange,
  showDone,
  onToggleDone,
  doneCount,
}: SubjectFilterProps) {
  if (subjects.length === 0) return null;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <Chip selected={active === null} onClick={() => onChange(null)}>
        All
      </Chip>

      {subjects.map((subject) => {
        const color = colorFor(subject, subjectColors);
        const selected = active === subject;
        return (
          <Chip
            key={subject}
            selected={selected}
            onClick={() => onChange(selected ? null : subject)}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            {subject}
          </Chip>
        );
      })}

      {doneCount > 0 && (
        <button
          type="button"
          onClick={onToggleDone}
          className={`ml-auto rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            showDone
              ? "bg-surface-2 text-text"
              : "text-muted hover:text-text"
          }`}
        >
          {showDone ? "Hide" : "Show"} done ({doneCount})
        </button>
      )}
    </div>
  );
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        selected
          ? "border-transparent bg-primary text-primary-fg"
          : "border-border bg-surface text-text hover:bg-surface-2"
      }`}
    >
      {children}
    </button>
  );
}
