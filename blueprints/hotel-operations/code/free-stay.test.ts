import { expect, test } from "vitest";
import { freeStay } from "./free-stay";

test("same day turnover", () => {
  expect(freeStay(2, 4, [1, 4])).toEqual(true);
});

test("middle night occupied", () => {
  expect(freeStay(2, 5, [3])).toEqual(false);
});
