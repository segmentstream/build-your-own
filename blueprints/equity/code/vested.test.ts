import { expect, test } from "vitest";
import { vested } from "./vested";

test("catch up at cliff", () => {
  expect(vested(120n, 3n, 3n, 12n)).toEqual(30n);
});

test("before cliff", () => {
  expect(vested(120n, 2n, 3n, 12n)).toEqual(0n);
});
