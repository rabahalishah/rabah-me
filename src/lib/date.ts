/** YYYY-MM-DD in UTC, so output does not depend on the build machine. */
export const toISODate = (date: Date) => date.toISOString().slice(0, 10);

/** "15 Jan 2026" */
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** "Jan 2026" from "2026-01" */
export const formatMonth = (month: string) =>
  new Date(`${month}-01`).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
