import { expect, test } from "vitest";
import { requiredUnits } from "./required-units";

test("round to whole batches", () => {
  expect(requiredUnits(11n, 10n, 3n)).toEqual(6n);
});

test("missing yield", () => {
  expect(requiredUnits(10n, 0n, 3n)).toEqual(null);
});
