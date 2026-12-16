import { expect, test } from "vitest";
import { nextStep } from "./next-step";

test("confirmed scope", () => {
  expect(nextStep("ready", "one", "one", "first", "first")).toEqual("reserve");
});

test("changed scope", () => {
  expect(nextStep("ready", "one", "one", "new", "old")).toEqual("review");
});

test("concurrent request", () => {
  expect(nextStep("reserved", "one", "one", "a", "a")).toEqual("reconcile");
});

test("timeout blocks replay", () => {
  expect(nextStep("unknown", "one", "one", "a", "a")).toEqual("reconcile");
});

test("receipt is enough to stop launches", () => {
  expect(nextStep("accepted", "one", "one", "a", "a")).toEqual("show-status");
});

test("another member cannot resume", () => {
  expect(nextStep("ready", "one", "two", "a", "a")).toEqual("deny");
});
