import { Assignment } from "./types";

const KEY = "homeroom.v1";

export interface Store {
  assignments: Assignment[];
  /** subject name (lowercased) -> hex color override */
  subjectColors: Record<string, string>;
}

const EMPTY: Store = { assignments: [], subjectColors: {} };

export function loadStore(): Store {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Store>;
    return {
      assignments: Array.isArray(parsed.assignments) ? parsed.assignments : [],
      subjectColors:
        parsed.subjectColors && typeof parsed.subjectColors === "object"
          ? parsed.subjectColors
          : {},
    };
  } catch {
    return EMPTY;
  }
}

export function saveStore(store: Store): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // Storage full or unavailable (e.g. private mode) — fail silently.
  }
}
