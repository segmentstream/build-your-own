import { expect, test } from "vitest";
import { missing } from "./missing";

test("complete", () => {
  expect(missing(["a", "b"], ["a", "b"])).toEqual([]);
});

test("duplicate completion", () => {
  expect(missing(["a", "b"], ["a", "a"])).toEqual(["b"]);
});
