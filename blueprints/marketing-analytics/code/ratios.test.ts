import { expect, test } from "vitest";
import { ratios } from "./ratios";

const cost = { currency: "eur", day: "Monday", minor: 10000 };
const sales = [20000, 10000, 5000].map(minor => ({ ...cost, minor }));
const paid = { currency: "eur", minor: 20000, clickDay: "Monday", model: "last", paid: true } as const;
const credits = [paid, { ...paid, minor: 10000, paid: false },
  { ...paid, minor: 5000, clickDay: null, paid: false }, { ...paid, model: "first" as const, minor: 15000 }];

test("paid ROAS excludes organic allocations and MER keeps unassigned orders", () => {
  expect(ratios("Monday", "eur", "last", [cost], sales, credits)).toEqual({ paidRoas: 2, mer: 3.5 });
  expect(ratios("Monday", "eur", "first", [cost], sales, credits).paidRoas).toBe(1.5);
});
test("click date, order date and currency are independent", () => {
  const later = sales.map(s => ({ ...s, day: "Tuesday" }));
  const spend = [cost, { ...cost, currency: "usd" }];
  expect(ratios("Monday", "eur", "last", spend, later, credits)).toEqual({ paidRoas: 2, mer: 0 });
  expect(ratios("Tuesday", "eur", "last", spend, later, credits)).toEqual({ paidRoas: null, mer: null });
  expect(ratios("Tuesday", "eur", "last", [{ ...cost, day: "Tuesday" }], later, credits))
    .toEqual({ paidRoas: 0, mer: 3.5 });
});
