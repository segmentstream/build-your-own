import { expect, test } from "vitest";
import { canIssue } from "./can-issue";

test("an incomplete manifest never authorizes release", () => {
  const approved = ["model", "finish", "sheet"];
  expect(canIssue(approved, new Array<string>(3), true, true)).toBe(false);
  expect(canIssue(approved, ["model", "finish", "draft"], true, true)).toBe(false);
});

test("all inputs match", () => {
  expect(canIssue(["model", "oak", "sheet"], ["model", "oak", "sheet"], true, true)).toEqual(true);
});

test("new finish requires review", () => {
  expect(canIssue(["model", "oak", "sheet"], ["model", "ash", "sheet"], true, true)).toEqual(false);
});

test("a revised model invalidates the set", () => {
  expect(canIssue(["a", "oak", "sheet"], ["b", "oak", "sheet"], true, true)).toEqual(false);
});

test("permission was withdrawn", () => {
  expect(canIssue(["a", "b", "c"], ["a", "b", "c"], true, false)).toEqual(false);
});

test("no redistribution license", () => {
  expect(canIssue(["a", "b", "c"], ["a", "b", "c"], false, true)).toEqual(false);
});
