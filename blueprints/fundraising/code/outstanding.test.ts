import { expect, test } from "vitest";
import { outstanding } from "./outstanding";

test("partial gift", () => {
  expect(outstanding(100n, [40n])).toEqual(60n);
});

test("above pledge", () => {
  expect(outstanding(100n, [120n])).toEqual(0n);
});
