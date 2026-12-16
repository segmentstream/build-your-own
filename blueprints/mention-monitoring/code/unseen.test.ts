import { expect, test } from "vitest";
import { unseen } from "./unseen";

test("new source with same local key", () => {
  expect(
    unseen(
      [
        ["a", "1"],
        ["b", "1"],
      ],
      [["a", "1"]],
    ),
  ).toEqual([["b", "1"]]);
});

test("two watches", () => {
  expect(
    unseen(
      [
        ["a", "1"],
        ["a", "1"],
      ],
      [],
    ),
  ).toEqual([["a", "1"]]);
});
