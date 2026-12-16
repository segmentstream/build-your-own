import { test, expect, vi } from "vitest";
import { exampleRunner } from "./launch";

test("two concurrent requests get one launch, then only status", async () => {
  const fire = vi.fn(async () => "sample-session");
  const run = exampleRunner("owner", "reviewed", fire);
  expect(await run("another", "reviewed")).toBe("deny");
  expect(await run("owner", "changed")).toBe("review");
  expect(fire).not.toHaveBeenCalled();
  expect(await Promise.all([run("owner", "reviewed"), run("owner", "reviewed")])).toEqual([
    "started",
    "reconcile",
  ]);
  expect(await run("owner", "reviewed")).toBe("show-status");
  expect(fire).toHaveBeenCalledTimes(1);
});
test("a provider can accept a task and lose its reply", async () => {
  const fire = vi.fn(async () => {
    throw new Error("Timeout");
  });
  const run = exampleRunner("owner", "reviewed", fire);
  expect(await run("owner", "reviewed")).toBe("reconcile");
  expect(await run("owner", "reviewed")).toBe("reconcile");
  expect(fire).toHaveBeenCalledTimes(1);
});
