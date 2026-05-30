import { memo, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/format-currency";

interface ResultRowProps {
  label: string;
  value?: string | number;
  formatAsCurrency?: boolean;
  highlight?: boolean;
  children?: ReactNode;
}

export const ResultRow = memo(function ResultRow({
  label,
  value,
  formatAsCurrency = false,
  highlight = false,
  children,
}: ResultRowProps) {
  const displayValue =
    children ??
    (formatAsCurrency && typeof value === "number"
      ? formatCurrency(value)
      : value);

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-b-0",
        highlight ? "font-semibold text-slate-900" : "text-slate-700",
      )}
    >
      <span className="text-sm">{label}</span>
      {children ? (
        children
      ) : (
        <span
          className={cn(
            "text-sm tabular-nums",
            highlight && "text-lg text-indigo-700",
          )}
        >
          {displayValue}
        </span>
      )}
    </div>
  );
});
