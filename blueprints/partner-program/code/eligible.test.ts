import { expect, test } from "vitest";
import { eligible } from "./eligible";

test("valid introduction", () => {
  expect(eligible("a", "b", 2, 1, 5, 4)).toEqual(true);
});

test("self credit", () => {
  expect(eligible("a", "a", 2, 1, 5, 4)).toEqual(false);
});

test("expired agreement", () => {
  expect(eligible("a", "b", 2, 1, 5, 5)).toEqual(false);
});
