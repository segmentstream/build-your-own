import { expect, test } from "vitest";
import { prorate } from "./prorate";

test("midpoint downgrade", () => {
  expect(prorate(200n, 100n, 15n, 30n)).toEqual(-50n);
});

test("outside period", () => {
  expect(prorate(200n, 100n, 31n, 30n)).toEqual(null);
});
