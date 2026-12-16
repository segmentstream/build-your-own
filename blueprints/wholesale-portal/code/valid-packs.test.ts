import { expect, test } from "vitest";
import { validPacks } from "./valid-packs";

test("whole packs", () => {
  expect(
    validPacks([
      [12n, 6n],
      [10n, 5n],
    ]),
  ).toEqual(true);
});

test("partial pack", () => {
  expect(validPacks([[11n, 6n]])).toEqual(false);
});
