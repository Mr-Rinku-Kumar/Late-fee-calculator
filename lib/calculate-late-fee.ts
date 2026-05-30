import { parseDateInput } from "./parse-date-input";
import { getLateFeeRate } from "./late-fee-tiers";
import type { LateFeeCalculationResult } from "./types";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * Normalizes a date to UTC midnight so day differences are calendar-based
 * and not affected by local timezone offsets.
 */
function toUtcMidnight(date: Date): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

/**
 * Counts full calendar days the payment is after the due date.
 * Returns 0 when payment is on or before the due date.
 */
export function calculateDaysOverdue(dueDate: Date, paymentDate: Date): number {
  const due = toUtcMidnight(dueDate);
  const payment = toUtcMidnight(paymentDate);
  const diffMs = payment.getTime() - due.getTime();
  const diffDays = Math.floor(diffMs / MS_PER_DAY);
  return Math.max(0, diffDays);
}

/**
 * Computes the late fee using the tiered rate schedule for days overdue.
 */
export function calculateLateFee(
  invoiceAmount: number,
  daysOverdue: number,
): number {
  const rate = getLateFeeRate(daysOverdue);
  return roundCurrency(invoiceAmount * rate);
}

/** Rounds monetary values to two decimal places */
export function roundCurrency(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Full late fee calculation pipeline used by the UI.
 * Expects validated ISO date strings and a positive finite invoice amount.
 */
export function calculateInvoiceLateFee(
  invoiceAmount: number,
  dueDate: string,
  paymentDate: string,
): LateFeeCalculationResult {
  const due = parseDateInput(dueDate);
  const payment = parseDateInput(paymentDate);
  const daysOverdue = calculateDaysOverdue(due, payment);
  const lateFeeRate = getLateFeeRate(daysOverdue);
  const lateFee = calculateLateFee(invoiceAmount, daysOverdue);
  const roundedInvoiceAmount = roundCurrency(invoiceAmount);

  return {
    invoiceAmount: roundedInvoiceAmount,
    dueDate,
    paymentDate,
    daysOverdue,
    lateFeeRate,
    lateFee,
    finalAmount: roundCurrency(roundedInvoiceAmount + lateFee),
  };
}
