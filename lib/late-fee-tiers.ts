/** Grace period end (inclusive) — no fee through this many days overdue */
export const LATE_FEE_GRACE_DAYS = 7;

export interface LateFeeTier {
  readonly minDays: number;
  readonly maxDays: number | null;
  readonly rate: number;
}

/** Tiered late fee schedule applied by days overdue */
export const LATE_FEE_TIERS: readonly LateFeeTier[] = [
  { minDays: 0, maxDays: 7, rate: 0 },
  { minDays: 8, maxDays: 30, rate: 0.02 },
  { minDays: 31, maxDays: 60, rate: 0.05 },
  { minDays: 61, maxDays: null, rate: 0.1 },
] as const;

/**
 * Returns the late fee rate for a given number of days overdue.
 * 0–7 days → 0%, 8–30 → 2%, 31–60 → 5%, 61+ → 10%.
 */
export function getLateFeeRate(daysOverdue: number): number {
  if (daysOverdue <= 7) return 0;
  if (daysOverdue <= 30) return 0.02;
  if (daysOverdue <= 60) return 0.05;
  return 0.1;
}

/** Human-readable day range for a tier row in the UI */
export function formatTierDayRange(tier: LateFeeTier): string {
  if (tier.maxDays === null) {
    return `More than ${tier.minDays - 1} days`;
  }
  if (tier.minDays === 0) {
    return `0–${tier.maxDays} days`;
  }
  return `${tier.minDays}–${tier.maxDays} days`;
}

/** Formats a decimal rate as a whole-percent string (e.g. 0.02 → "2%") */
export function formatLateFeeRate(rate: number): string {
  return `${(rate * 100).toFixed(0)}%`;
}

/**
 * Returns the tier that applies to the given days overdue.
 */
export function getLateFeeTier(daysOverdue: number): LateFeeTier {
  const rate = getLateFeeRate(daysOverdue);
  return (
    LATE_FEE_TIERS.find((tier) => tier.rate === rate) ?? LATE_FEE_TIERS[0]
  );
}
