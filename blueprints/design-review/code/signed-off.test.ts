import { expect, test } from "vitest";
import { signedOff } from "./signed-off";

test("matched edition", () => {
  expect(signedOff(["a"], new Map([["a", "new"]]), "new", 0)).toEqual(true);
});

test("prior edition", () => {
  expect(signedOff(["a"], new Map([["a", "old"]]), "new", 0)).toEqual(false);
});

test("empty panel", () => {
  expect(signedOff([], new Map(), "new", 0)).toEqual(false);
});
