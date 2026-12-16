import { expect, test } from "vitest";
import { voided } from "./voided";

test("partial preparation", () => {
  expect(voided(3n, 1n)).toEqual({ release: 2n, waste: 1n });
});

test("invalid quantity", () => {
  expect(voided(2n, 3n)).toEqual(null);
});
