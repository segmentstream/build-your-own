import { expect, test } from "vitest";
import { netPerBuyer } from "./net-per-buyer";

test("retain all original buyers", () => {
  expect(netPerBuyer([100n, 50n, -50n], 2n)).toEqual({ net: 100n, buyers: 2n });
});

test("empty cohort", () => {
  expect(netPerBuyer([], 0n)).toEqual(null);
});
