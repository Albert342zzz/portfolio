import type { YearMonth } from "@/content/types";
import { formatYearMonth } from "@/lib/period";

interface PeriodRangeProps {
  start: YearMonth;
  /** Leave out for something still going. */
  end?: YearMonth;
  /** Shown instead of an end date, e.g. "Present". */
  presentLabel: string;
  className?: string;
}

/** "Sep 2024 – Present", with machine-readable <time> elements. */
export function PeriodRange({
  start,
  end,
  presentLabel,
  className,
}: PeriodRangeProps) {
  return (
    <p className={className}>
      <time dateTime={start}>{formatYearMonth(start)}</time>
      {" – "}
      {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : presentLabel}
    </p>
  );
}
