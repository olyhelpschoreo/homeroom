/** A friendly, high-contrast palette used for subject color chips. */
export const PALETTE = [
  "#ef4444", // red
  "#f97316", // orange
  "#f59e0b", // amber
  "#22c55e", // green
  "#14b8a6", // teal
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#ec4899", // pink
];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** Deterministic default color for a subject name. */
export function defaultColor(subject: string): string {
  if (!subject.trim()) return PALETTE[5];
  return PALETTE[hashString(subject.trim().toLowerCase()) % PALETTE.length];
}

/** Resolve a subject's color, honoring any user override. */
export function colorFor(
  subject: string,
  overrides: Record<string, string>
): string {
  return overrides[subject.trim().toLowerCase()] ?? defaultColor(subject);
}

/** Translucent version of a hex color, for soft chip backgrounds. */
export function tint(hex: string, alpha = 0.14): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
