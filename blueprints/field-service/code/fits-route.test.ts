import { expect, test } from "vitest";
import { fitsRoute } from "./fits-route";

test("both transfers fit", () => {
  expect(fitsRoute(10, 5, 15, 25, 5, 30)).toEqual(true);
});

test("return trip too long", () => {
  expect(fitsRoute(10, 5, 15, 25, 6, 30)).toEqual(false);
});
