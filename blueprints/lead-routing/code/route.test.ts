import { expect, test } from "vitest";
import { route } from "./route";

test("existing owner", () => {
  expect(route("a", [["b", 2]])).toEqual("a");
});

test("ambiguous territory", () => {
  expect(
    route(null, [
      ["a", 2],
      ["b", 2],
    ]),
  ).toEqual(null);
});

test("winning priority", () => {
  expect(
    route(null, [
      ["a", 1],
      ["b", 2],
    ]),
  ).toEqual("b");
});
