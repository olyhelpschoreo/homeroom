"use client";

import { PlusIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  overdueCount: number;
  todayCount: number;
  onAdd: () => void;
}

function Summary({ overdue, today }: { overdue: number; today: number }) {
  if (overdue === 0 && today === 0) {
    return <span className="text-muted">You&rsquo;re all caught up — nice. 🎉</span>;
  }
  return (
    <span className="text-muted">
      {overdue > 0 && (
        <span className="font-semibold text-[#ef4444]">
          {overdue} overdue
        </span>
      )}
      {overdue > 0 && today > 0 && <span className="px-1">·</span>}
      {today > 0 && (
        <span className="font-semibold text-[#d97706]">
          {today} due today
        </span>
      )}
    </span>
  );
}

export function Header({ overdueCount, todayCount, onAdd }: HeaderProps) {
  return (
    <header className="mb-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="text-xl font-bold tracking-tight">Homeroom</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-fg shadow-sm transition-transform hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <PlusIcon className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm">
        <Summary overdue={overdueCount} today={todayCount} />
      </p>
    </header>
  );
}

function Logo() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H18a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6.5A1.5 1.5 0 0 0 5 20.5z" />
        <path d="M9 11l2 2 4-4" />
      </svg>
    </span>
  );
}
