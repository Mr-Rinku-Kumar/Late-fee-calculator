/** Raw string values from the calculator form */
export interface InvoiceFormValues {
  invoiceAmount: string;
  dueDate: string;
  paymentDate: string;
}

/** Parsed and validated form data ready for calculation */
export interface ValidatedInvoiceForm {
  invoiceAmount: number;
  dueDate: string;
  paymentDate: string;
}

/** Field-level validation errors keyed by form field */
export type InvoiceFormErrors = Partial<
  Record<keyof InvoiceFormValues, string>
>;

/** Discriminated union for validation outcomes */
export type InvoiceFormValidationResult =
  | { success: true; data: ValidatedInvoiceForm }
  | { success: false; errors: InvoiceFormErrors };

/** Result of late fee calculation shown in the summary */
export interface LateFeeCalculationResult {
  invoiceAmount: number;
  dueDate: string;
  paymentDate: string;
  daysOverdue: number;
  /** Applied tier rate as a decimal (e.g. 0.02 for 2%) */
  lateFeeRate: number;
  lateFee: number;
  finalAmount: number;
}

/** Invoice payment status derived from days overdue */
export type InvoiceStatus = "paid-on-time" | "grace-period" | "overdue";
