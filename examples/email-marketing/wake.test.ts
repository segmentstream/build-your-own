import { expect, test } from "vitest";

// Re-read these values under lock. Reserve only once per enrolment, step and recipient.
type Step = {
  subscribed: boolean; suppressed: boolean; qualified: boolean;
  tested: string; approved: string | null; current: string; reserved: boolean;
};
function wake(s: Step) {
  if (!s.subscribed || s.suppressed || !s.qualified) return "exit";
  if (s.reserved) return "inspect receipt";
  if (s.current !== s.tested || s.current !== s.approved) return "hold";
  return "reserve";
}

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
