import { expect, test } from "vitest";
import { pending } from "./pending";

test("only fresh placement", () => {
  expect(pending(["a", "b", "c"], ["a"], ["b"])).toEqual(["c"]);
});

test("repeated destination", () => {
  expect(pending(["a", "a"], [], [])).toEqual(["a"]);
});
