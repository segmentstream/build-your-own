import { expect, test } from "vitest";
import { classify } from "./classify";

test("new bill", () => {
  expect(classify(false, false, false)).toEqual("candidate");
});

test("second scan", () => {
  expect(classify(false, true, true)).toEqual("compare-copies");
});

test("altered total", () => {
  expect(classify(false, true, false)).toEqual("investigate");
});
