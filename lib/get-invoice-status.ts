import { LATE_FEE_GRACE_DAYS } from "./late-fee-tiers";
import type { InvoiceStatus } from "./types";

/**
 * Derives invoice status from days overdue:
 * - 0 days → paid on time
 * - 1–7 days → grace period (no fee yet)
 * - 8+ days → overdue (late fee applies)
 */
export function getInvoiceStatus(daysOverdue: number): InvoiceStatus {
  if (daysOverdue === 0) {
    return "paid-on-time";
  }

  if (daysOverdue <= LATE_FEE_GRACE_DAYS) {
    return "grace-period";
  }

  return "overdue";
}

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  "paid-on-time": "Paid On Time",
  "grace-period": "Grace Period",
  overdue: "Overdue",
};
