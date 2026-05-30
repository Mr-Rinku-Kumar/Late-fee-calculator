const DATE_INPUT_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Parses an ISO date string (YYYY-MM-DD) into a Date at UTC midnight.
 * Callers should use isValidDateInput first — invalid strings may roll over
 * (e.g. 2025-02-30 becomes March 2).
 */
export function parseDateInput(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Validates that a date input string is well-formed and represents a real calendar date.
 */
export function isValidDateInput(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || !DATE_INPUT_PATTERN.test(trimmed)) {
    return false;
  }

  const parsed = parseDateInput(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }

  // Reject values JavaScript silently normalizes (e.g. Feb 30 → Mar 2)
  const [year, month, day] = trimmed.split("-").map(Number);
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}
