import { expect, test } from "vitest";
import { renewal } from "./renewal";

test("lead boundary", () => {
  expect(renewal(30, 30, false)).toEqual("prepare");
});

test("unconfirmed expiry", () => {
  expect(renewal(-1, 30, false)).toEqual("urgent-review");
});
