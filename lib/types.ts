export type Priority = "low" | "normal" | "high";

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  /** Local calendar date, ISO `yyyy-mm-dd` (no time component). */
  dueDate: string;
  notes?: string;
  priority: Priority;
  done: boolean;
  /** ISO timestamp of when it was created. */
  createdAt: string;
}

/** The editable fields a user supplies when adding or editing. */
export type AssignmentInput = Pick<
  Assignment,
  "title" | "subject" | "dueDate" | "notes" | "priority"
>;

export const PRIORITY_RANK: Record<Priority, number> = {
  high: 0,
  normal: 1,
  low: 2,
};
