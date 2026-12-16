import { expect, test } from "vitest";
import { plan } from "./plan";

test("new identity", () => {
  expect(plan(new Map(), "a", "v1")).toEqual("insert");
});

test("replay", () => {
  expect(plan(new Map([["a", "v1"]]), "a", "v1")).toEqual("skip");
});

test("source changed", () => {
  expect(plan(new Map([["a", "v1"]]), "a", "v2")).toEqual("conflict");
});
