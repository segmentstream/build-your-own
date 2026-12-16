import { expect, test } from "vitest";
import { wake } from "./wake";

test("a delayed campaign rechecks consent, tested content and delivery", () => {
  const s = { subscribed: true, suppressed: false, qualified: true,
    tested: "v1", approved: "v1", current: "v1", reserved: false };
  expect(wake(s)).toBe("reserve");
  expect(wake({ ...s, subscribed: false })).toBe("exit");
  expect(wake({ ...s, suppressed: true })).toBe("exit");
  expect(wake({ ...s, qualified: false })).toBe("exit");
  expect(wake({ ...s, current: "v2", approved: "v2" })).toBe("hold");
  expect(wake({ ...s, approved: null })).toBe("hold");
  expect(wake({ ...s, reserved: true })).toBe("inspect receipt");
});
