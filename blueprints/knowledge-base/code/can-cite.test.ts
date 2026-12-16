import { expect, test } from "vitest";
import { canCite } from "./can-cite";

test("all sources visible", () => {
  expect(canCite(["a"], new Set(["a"]), new Set())).toEqual(true);
});

test("mixed visibility", () => {
  expect(canCite(["a", "b"], new Set(["a"]), new Set())).toEqual(false);
});

test("withdrawal", () => {
  expect(canCite(["a"], new Set(["a"]), new Set(["a"]))).toEqual(false);
});
