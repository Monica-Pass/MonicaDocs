import test from "node:test";
import assert from "node:assert/strict";
import { buildCalendarMonthLabels } from "../.vitepress/theme/githubCalendar.mjs";

function makeYearCells(start = "2025-12-20", days = 365) {
  const first = new Date(`${start}T00:00:00Z`);
  const cells = Array.from({ length: first.getUTCDay() }, (_, index) => ({ date: `padding-${index}`, isPadding: true }));
  for (let offset = 0; offset < days; offset += 1) {
    const date = new Date(first);
    date.setUTCDate(date.getUTCDate() + offset);
    cells.push({ date: date.toISOString().slice(0, 10) });
  }
  return cells;
}

test("keeps both December labels when the year range crosses a year boundary", () => {
  const labels = buildCalendarMonthLabels(makeYearCells(), "en-US");
  assert.deepEqual(labels.map(label => label.label), ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  assert.deepEqual(labels.map(label => label.index), [1, 3, 7, 11, 16, 20, 25, 29, 33, 38, 42, 46, 51]);
});

test("emits one label per calendar month and skips padding weeks", () => {
  for (const locale of ["zh-CN", "ja-JP", "ru-RU", "vi-VN"]) {
    const labels = buildCalendarMonthLabels(makeYearCells(), locale);
    assert.equal(labels.length, 13, locale);
    assert.equal(labels[0].label, labels.at(-1).label, locale);
    assert.equal(new Set(labels.map(label => `${label.index}:${label.label}`)).size, 13, locale);
  }
  assert.deepEqual(buildCalendarMonthLabels([{ date: "padding-0", isPadding: true }], "en-US"), []);
});

test("starts a Sunday-aligned range at its first week column", () => {
  const labels = buildCalendarMonthLabels(makeYearCells("2026-01-04", 35), "en-US");
  assert.deepEqual(labels.map(label => label.label), ["Jan", "Feb"]);
  assert.deepEqual(labels.map(label => label.index), [0, 4]);
});
