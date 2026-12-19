import { strict as assert } from "node:assert";
import { test } from "node:test";
import { capacity, monthStats, staffing, comparison } from "./analytics.ts";
test("контрольные сценарии смены", () => {
  for (const [n, hours, perPerson, balance, status] of [
    [5, 35, 9.6, -13, "Дефицит"],
    [6, 42, 8, -6, "Дефицит"],
    [7, 49, 48 / 7, 1, "Баланс"],
    [8, 56, 6, 8, "Резерв"],
    [9, 63, 48 / 9, 15, "Резерв"],
    [10, 70, 4.8, 22, "Резерв"],
  ] as const) {
    assert.deepEqual(capacity(n), {
      hours,
      perPerson,
      balance,
      utilization: (48 / hours) * 100,
      status,
    });
  }
  assert.ok(capacity(3).utilization > 100);
  assert.equal(capacity(15).status, "Резерв");
  for (const n of [0, -1, 1.5, NaN, Infinity])
    assert.throws(() => capacity(n), RangeError);
});
test("штат, динамика и сравнение воронок", () => {
  assert.deepEqual(staffing, {
    shift: 7,
    weekly: 49,
    sixDays: 9,
    base: 10,
    recommended: [12, 13],
  });
  assert.equal(monthStats(0).warmGrowth, null);
  assert.equal(monthStats(0).hotGrowth, null);
  assert.equal(monthStats(2).ratio, 176 / 18);
  assert.equal(comparison.difference, 36);
  assert.equal(comparison.ratio, 43 / 7);
});
