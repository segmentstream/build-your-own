import { expect, test } from "vitest";
import { canBrief } from "./can-brief";

test("interactive private request", () => {
  expect(canBrief("one", "one", "private", [true, true], false, [false, false])).toEqual(true);
});

test("two background grants", () => {
  expect(canBrief("one", "one", "private", [true, true], true, [true, true])).toEqual(true);
});

test("wrong recipient", () => {
  expect(canBrief("one", "two", "private", [true, true], false, [true, true])).toEqual(false);
});

test("group request", () => {
  expect(canBrief("one", "one", "group", [true, true], false, [true, true])).toEqual(false);
});

test("missing calendar", () => {
  expect(canBrief("one", "one", "private", [true, false], false, [true, true])).toEqual(false);
});

test("one background grant", () => {
  expect(canBrief("one", "one", "private", [true, true], true, [true, false])).toEqual(false);
});
