import { expect, test } from "vitest";
import { overage } from "./overage";

test("crossing allowance", () => {
  expect(overage(60, 45, 30)).toEqual(15);
});

test("allowance used", () => {
  expect(overage(60, 90, 15)).toEqual(15);
});
