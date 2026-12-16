import { expect, test } from "vitest";
import { visible } from "./visible";

test("draft skipped", () => {
  expect(
    visible(5, [
      { id: "a", start: 1, approved: true },
      { id: "b", start: 2, approved: false },
    ]),
  ).toEqual("a");
});

test("future release hidden", () => {
  expect(visible(5, [{ id: "a", start: 6, approved: true }])).toEqual(null);
});
