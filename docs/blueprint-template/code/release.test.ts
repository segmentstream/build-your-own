import { expect, test } from "vitest";
import { mayRelease } from "./release";

test("only the approved revision can be released by an authorised person", () => {
  expect(mayRelease(2, 2, true)).toBe(true);
  expect(mayRelease(2, 1, true)).toBe(false);
  expect(mayRelease(2, null, true)).toBe(false);
  expect(mayRelease(2, 2, false)).toBe(false);
});
