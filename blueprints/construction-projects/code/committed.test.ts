import { expect, test } from "vitest";
import { committed } from "./committed";

test("signed reduction", () => {
  expect(
    committed(100n, [
      [-10n, true],
      [20n, false],
    ]),
  ).toEqual(90n);
});

test("pending increase", () => {
  expect(committed(100n, [[50n, false]])).toEqual(100n);
});
