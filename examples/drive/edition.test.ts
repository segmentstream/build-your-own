import { expect, test } from "vitest";
import { approvedVersion, canExport, exportSource } from "./edition";

test("a pending template edit never replaces approved text", () => {
  const pending = { id: 2, approval: "draft" } as const;
  expect(approvedVersion([pending])).toBeUndefined();
  expect(approvedVersion([pending, { id: 1, approval: "approved" }])).toBe(1);
});
test("a signed edition cannot silently fall back to a fresh print", () => {
  expect(exportSource("current").source).toBe("current view");
  expect(exportSource("snapshot").source).toBe("saved revision");
  expect(exportSource("signed", "sealed").expectedHash).toBe("sealed");
  expect(() => exportSource("signed")).toThrow();
});
test("expiry, extension and revocation apply to the entire download path", () => {
  const child = { active: true, download: true, expiresAt: null };
  const root = { ...child, expiresAt: 20 };
  expect(canExport([], 20)).toBe(false);
  expect(canExport([root, child], 20)).toBe(false);
  expect(canExport([{ ...root, expiresAt: 21 }, child], 20)).toBe(true);
  expect(canExport([{ ...child, download: false }, child], 20)).toBe(false);
  expect(canExport([{ ...child, active: false }, child], 20)).toBe(false);
});
