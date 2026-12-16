import { expect, test } from "vitest";
import { regressions } from "./regressions";

test("preserved behavior", () => {
  expect(regressions(new Map([["a", true]]), new Map([["a", true]]))).toEqual([]);
});

test("missing and regressed", () => {
  expect(
    regressions(
      new Map([
        ["a", true],
        ["b", true],
      ]),
      new Map([["b", false]]),
    ),
  ).toEqual(["a", "b"]);
});
