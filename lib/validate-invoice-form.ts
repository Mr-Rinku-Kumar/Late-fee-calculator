import { MAX_INVOICE_AMOUNT, parseInvoiceAmount } from "./parse-invoice-amount";
import { isValidDateInput } from "./parse-date-input";
import type {
  InvoiceFormErrors,
  InvoiceFormValidationResult,
  InvoiceFormValues,
} from "./types";

/**
 * Validates raw form values, parses the invoice amount, and returns either
 * validated data or field-level errors. Empty object in errors means valid.
 */
export function validateInvoiceForm(
  values: InvoiceFormValues,
): InvoiceFormValidationResult {
  const errors: InvoiceFormErrors = {};

  const trimmedAmount = values.invoiceAmount.trim();
  if (!trimmedAmount) {
    errors.invoiceAmount = "Invoice amount is required.";
  } else if (parseInvoiceAmount(trimmedAmount) === null) {
    errors.invoiceAmount = `Enter a positive amount up to ${MAX_INVOICE_AMOUNT.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} with at most two decimal places.`;
  }

  const trimmedDueDate = values.dueDate.trim();
  if (!trimmedDueDate) {
    errors.dueDate = "Due date is required.";
  } else if (!isValidDateInput(trimmedDueDate)) {
    errors.dueDate = "Enter a valid due date.";
  }

  const trimmedPaymentDate = values.paymentDate.trim();
  if (!trimmedPaymentDate) {
    errors.paymentDate = "Payment date is required.";
  } else if (!isValidDateInput(trimmedPaymentDate)) {
    errors.paymentDate = "Enter a valid payment date.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  // Safe to parse — validation above guarantees non-null amount and valid dates
  const invoiceAmount = parseInvoiceAmount(trimmedAmount)!;

  return {
    success: true,
    data: {
      invoiceAmount,
      dueDate: trimmedDueDate,
      paymentDate: trimmedPaymentDate,
    },
  };
}
