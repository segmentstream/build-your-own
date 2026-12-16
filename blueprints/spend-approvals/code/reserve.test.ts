import { expect, test } from "vitest";
import { reserve } from "./reserve";

test("exact remaining budget", () => {
  expect(reserve(100n, 30n, 20n, 50n, false)).toEqual(true);
});

test("reserved funds count", () => {
  expect(reserve(100n, 30n, 20n, 60n, false)).toEqual(false);
});

test("self approval", () => {
  expect(reserve(100n, 0n, 0n, 10n, true)).toEqual(false);
});
