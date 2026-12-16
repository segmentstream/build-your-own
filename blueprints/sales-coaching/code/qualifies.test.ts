import { expect, test } from "vitest";
import { qualifies } from "./qualifies";

test("mandatory criterion passes", () => {
  expect(qualifies([4, 5], [0])).toEqual(true);
});

test("high average hides a miss", () => {
  expect(qualifies([3, 5, 5], [0])).toEqual(false);
});
