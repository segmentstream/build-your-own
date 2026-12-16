import { expect, test } from "vitest";
import { minutes } from "./minutes";

test("shift spans day boundary", () => {
  expect(minutes(1400, 1520, 20)).toEqual(100);
});

test("break exceeds shift", () => {
  expect(minutes(20, 40, 30)).toEqual(null);
});
