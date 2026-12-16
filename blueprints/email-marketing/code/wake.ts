// Re-read these values under lock. Reserve only once per enrolment, step and recipient.
type Step = {
  subscribed: boolean; suppressed: boolean; qualified: boolean;
  tested: string; approved: string | null; current: string; reserved: boolean;
};
export function wake(s: Step) {
  if (!s.subscribed || s.suppressed || !s.qualified) return "exit";
  if (s.reserved) return "inspect receipt";
  if (s.current !== s.tested || s.current !== s.approved) return "hold";
  return "reserve";
}
