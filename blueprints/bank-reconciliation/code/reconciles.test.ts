import { expect, test } from "vitest";
import { reconciles } from "./reconciles";

test("signed movements", () => {
  expect(
    reconciles(
      100n,
      new Map([
        ["a", -30n],
        ["b", 10n],
      ]),
      2,
      80n,
    ),
  ).toEqual(true);
});

test("collapsed duplicate line", () => {
  expect(reconciles(100n, new Map([["a", 0n]]), 2, 100n)).toEqual(false);
});
