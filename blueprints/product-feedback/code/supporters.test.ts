import { expect, test } from "vitest";
import { supporters } from "./supporters";

test("shared supporter", () => {
  expect(supporters(["a", "b"], ["b", "c"])).toEqual(3);
});

test("anonymous entries excluded", () => {
  expect(supporters([""], [])).toEqual(0);
});
