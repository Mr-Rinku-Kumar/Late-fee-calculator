/** Maximum supported invoice amount (avoids floating-point precision loss) */
export const MAX_INVOICE_AMOUNT = 999_999_999.99;

/** Matches positive currency values with up to two decimal places */
const INVOICE_AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;

/**
 * Parses and validates a raw invoice amount string.
 * Returns null when the value is empty, malformed, non-positive, or too large.
 */
export function parseInvoiceAmount(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed || !INVOICE_AMOUNT_PATTERN.test(trimmed)) {
    return null;
  }

  const amount = Number(trimmed);
  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > MAX_INVOICE_AMOUNT
  ) {
    return null;
  }

  return amount;
}
