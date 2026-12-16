import { expect, test } from "vitest";
import { present } from "./present";

test("active offer", () => {
  expect(present(true, 2, 2, 1, 3)).toEqual(true);
});

test("withdrawn listing", () => {
  expect(present(false, 2, 2, 1, 3)).toEqual(false);
});
