import { expect, test } from "vitest";
import { promote } from "./promote";

test("skip frozen pass", () => {
  expect(promote(2, 1, ["a", "b"], new Set(["b"]))).toEqual("b");
});

test("full class", () => {
  expect(promote(2, 2, ["b"], new Set(["b"]))).toEqual(null);
});
