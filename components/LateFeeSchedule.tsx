import { cn } from "@/lib/cn";
import {
  formatLateFeeRate,
  formatTierDayRange,
  LATE_FEE_TIERS,
} from "@/lib/late-fee-tiers";

interface LateFeeScheduleProps {
  className?: string;
}

export function LateFeeSchedule({ className }: LateFeeScheduleProps) {
  return (
    <div className={cn("mt-4", className)}>
      <p className="text-xs font-medium uppercase tracking-wide text-indigo-200">
        Fee schedule
      </p>
      <ul className="mt-2 space-y-1.5">
        {LATE_FEE_TIERS.map((tier) => (
          <li
            key={`${tier.minDays}-${tier.maxDays ?? "max"}`}
            className="flex items-center justify-between gap-4 text-sm text-indigo-50"
          >
            <span>{formatTierDayRange(tier)} overdue</span>
            <span className="font-semibold tabular-nums">
              {formatLateFeeRate(tier.rate)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
