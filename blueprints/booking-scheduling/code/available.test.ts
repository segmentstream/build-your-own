import { expect, test } from "vitest";
import { available } from "./available";

test("adjacent slots are disjoint", () => {
  expect(
    available(10, 20, [
      [0, 10],
      [20, 30],
    ]),
  ).toEqual(true);
});

test("a containing request conflicts", () => {
  expect(available(10, 40, [[20, 30]])).toEqual(false);
});

test("zero duration is invalid", () => {
  expect(available(10, 10, [])).toEqual(false);
});
