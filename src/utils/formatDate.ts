/** Formats an ISO date (YYYY-MM-DD) as e.g. "5 Dec 2026", independent of the visitor's time zone. */
export function formatDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
