import {
  formatLateFeeRate,
  LATE_FEE_GRACE_DAYS,
} from "./late-fee-tiers";
import { formatCurrency } from "./format-currency";
import type { LateFeeCalculationResult } from "./types";

/**
 * Returns a human-readable explanation of the calculated late fee outcome.
 */
export function getLateFeeMessage(result: LateFeeCalculationResult): string {
  if (result.lateFee > 0) {
    const ratePercent = formatLateFeeRate(result.lateFeeRate);
    return `Late fee of ${formatCurrency(result.lateFee)} applied at the ${ratePercent} tier for ${result.daysOverdue} days overdue.`;
  }

  if (result.daysOverdue > 0) {
    const dayLabel = result.daysOverdue === 1 ? "day" : "days";
    return `Payment is ${result.daysOverdue} ${dayLabel} overdue but within the ${LATE_FEE_GRACE_DAYS}-day grace period — no fee applied.`;
  }

  return "Payment is on time — no late fee.";
}
