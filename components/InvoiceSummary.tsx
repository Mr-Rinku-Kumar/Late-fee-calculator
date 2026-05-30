import { formatDisplayDate } from "@/lib/format-date";
import { formatLateFeeRate } from "@/lib/late-fee-tiers";
import { getLateFeeMessage } from "@/lib/get-late-fee-message";
import type { LateFeeCalculationResult } from "@/lib/types";
import { InvoiceStatusBadge } from "./InvoiceStatusBadge";
import { ResultRow } from "./ResultRow";

interface InvoiceSummaryProps {
  result: LateFeeCalculationResult;
}

export function InvoiceSummary({ result }: InvoiceSummaryProps) {
  return (
    <section
      className="border-t border-slate-100 bg-slate-50 px-6 py-5"
      aria-live="polite"
      aria-label="Calculation results"
    >
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Summary
      </h2>
      <div className="rounded-lg bg-white px-4 shadow-sm ring-1 ring-slate-100">
        <ResultRow
          label="Invoice Amount"
          value={result.invoiceAmount}
          formatAsCurrency
        />
        <ResultRow
          label="Due Date"
          value={formatDisplayDate(result.dueDate)}
        />
        <ResultRow
          label="Payment Date"
          value={formatDisplayDate(result.paymentDate)}
        />
        <ResultRow label="Days Overdue" value={result.daysOverdue} />
        <ResultRow
          label="Late Fee %"
          value={formatLateFeeRate(result.lateFeeRate)}
        />
        <ResultRow
          label="Late Fee Amount"
          value={result.lateFee}
          formatAsCurrency
        />
        <ResultRow
          label="Final Amount"
          value={result.finalAmount}
          formatAsCurrency
          highlight
        />
        <ResultRow label="Status">
          <InvoiceStatusBadge daysOverdue={result.daysOverdue} />
        </ResultRow>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        {getLateFeeMessage(result)}
      </p>
    </section>
  );
}
