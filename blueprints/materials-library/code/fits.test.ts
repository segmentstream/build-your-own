import { expect, test } from "vitest";
import { fits } from "./fits";

test("quarter turn fits", () => {
  expect(fits(80, 120, 120, 90, true)).toEqual(true);
});

test("original orientation exceeds depth", () => {
  expect(fits(80, 120, 120, 90, false)).toEqual(false);
});
