import type { YearMonth } from "@/content/types";

// UTC on both sides, so the month never shifts with the build machine's zone.
const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2024-09" → "Sep 2024". */
export function formatYearMonth(value: YearMonth): string {
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  return monthYear.format(Date.UTC(year, month - 1));
}
