import { expect, test } from "vitest";
import { mayClaim } from "./may-claim";

test("owner can claim current draft", () => {
  expect(mayClaim("rep", "rep", 2, 2, "mail", "mail")).toEqual(true);
});

test("transfer invalidates owner", () => {
  expect(mayClaim("rep", "peer", 2, 2, "mail", "mail")).toEqual(false);
});

test("cross-channel change", () => {
  expect(mayClaim("rep", "rep", 2, 3, "mail", "mail")).toEqual(false);
});

test("recipient changed", () => {
  expect(mayClaim("rep", "rep", 2, 2, "group", "mail")).toEqual(false);
});
