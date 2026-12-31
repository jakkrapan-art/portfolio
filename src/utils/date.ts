// Content files store dates as YYYY-MM-DD, which JavaScript reads as UTC.
// Everything here stays in UTC so no visitor sees the previous day.
export const formatDate = (date: string): string =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`;

export const formatDuration = (start: string, end: Date = new Date()): string => {
  const from = new Date(start);
  let months =
    (end.getUTCFullYear() - from.getUTCFullYear()) * 12 + end.getUTCMonth() - from.getUTCMonth();
  if (end.getUTCDate() < from.getUTCDate()) months -= 1;

  return `${plural(Math.floor(months / 12), 'year')} ${plural(months % 12, 'month')}`;
};
