/**
 * Return month labels for the GitHub-style activity grid.
 * One label starts each calendar month present in the grid.
 * Keys include the year so that December at both ends of the range is kept.
 * @param {{ date: string; isPadding?: boolean }[]} cells
 * @param {string} dateLocale
 * @returns {{ index: number; label: string }[]}
 */
export function buildCalendarMonthLabels(cells, dateLocale) {
  const labels = [];
  const seenMonths = new Set();

  for (let index = 0; index < cells.length; index += 7) {
    const item = cells[index];
    if (!item || item.isPadding) continue;

    const monthKey = item.date.slice(0, 7);
    if (seenMonths.has(monthKey)) continue;
    seenMonths.add(monthKey);

    const date = new Date(`${item.date}T00:00:00Z`);
    labels.push({
      index: Math.floor(index / 7),
      label: date.toLocaleString(dateLocale, { month: "short", timeZone: "UTC" }),
    });
  }

  return labels;
}
