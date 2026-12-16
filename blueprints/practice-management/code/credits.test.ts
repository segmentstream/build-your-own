import { expect, test } from "vitest";
import { credits } from "./credits";

test("final credit held", () => {
  expect(credits(4, 3, 1)).toEqual(0);
});

test("overcommitted", () => {
  expect(credits(4, 3, 2)).toEqual(null);
});
