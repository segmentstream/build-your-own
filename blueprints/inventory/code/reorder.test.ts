import { expect, test } from "vitest";
import { reorder } from "./reorder";

test("allow for open purchases", () => {
  expect(reorder(8n, 3n, 2n, 10n)).toEqual(3n);
});

test("inconsistent count", () => {
  expect(reorder(2n, 3n, 5n, 10n)).toEqual(null);
});
