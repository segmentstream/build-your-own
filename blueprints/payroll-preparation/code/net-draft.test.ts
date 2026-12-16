import { expect, test } from "vitest";
import { netDraft } from "./net-draft";

test("supplied deductions", () => {
  expect(netDraft(100n, [20n, 5n])).toEqual(75n);
});

test("exception requires review", () => {
  expect(netDraft(100n, [110n])).toEqual(null);
});
