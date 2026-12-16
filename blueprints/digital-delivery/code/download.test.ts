import { expect, test } from "vitest";
import { download } from "./download";

test("paid buyer", () => {
  expect(download("a", "a", "paid", 1, 3)).toEqual(true);
});

test("refund overrides expiry", () => {
  expect(download("a", "a", "refunded", 1, 3)).toEqual(false);
});

test("another buyer", () => {
  expect(download("a", "b", "paid", 1, 3)).toEqual(false);
});
