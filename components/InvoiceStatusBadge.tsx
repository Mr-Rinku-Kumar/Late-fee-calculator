import { cn } from "@/lib/cn";
import {
  getInvoiceStatus,
  INVOICE_STATUS_LABELS,
} from "@/lib/get-invoice-status";
import type { InvoiceStatus } from "@/lib/types";

interface InvoiceStatusBadgeProps {
  daysOverdue: number;
  className?: string;
}

const statusStyles: Record<
  InvoiceStatus,
  { badge: string; dot: string }
> = {
  "paid-on-time": {
    badge: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  "grace-period": {
    badge: "bg-amber-50 text-amber-900 ring-amber-200",
    dot: "bg-amber-500",
  },
  overdue: {
    badge: "bg-rose-50 text-rose-800 ring-rose-200",
    dot: "bg-rose-500",
  },
};

export function InvoiceStatusBadge({
  daysOverdue,
  className,
}: InvoiceStatusBadgeProps) {
  const status = getInvoiceStatus(daysOverdue);
  const label = INVOICE_STATUS_LABELS[status];
  const styles = statusStyles[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        styles.badge,
        className,
      )}
      role="status"
      aria-label={`Invoice status: ${label}`}
    >
      <span
        className={cn("size-1.5 shrink-0 rounded-full", styles.dot)}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
