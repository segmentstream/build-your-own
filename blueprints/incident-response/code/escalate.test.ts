import { expect, test } from "vitest";
import { escalate } from "./escalate";

test("deadline reached", () => {
  expect(escalate(10, 10, "open", 2, [1])).toEqual(true);
});

test("duplicate wake", () => {
  expect(escalate(11, 10, "open", 2, [1, 2])).toEqual(false);
});

test("acknowledgement cancels page", () => {
  expect(escalate(11, 10, "acknowledged", 2, [])).toEqual(false);
});
