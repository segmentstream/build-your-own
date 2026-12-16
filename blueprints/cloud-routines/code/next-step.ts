// Local decision with synthetic inputs. Supply validated values from the action.
export function nextStep(
  state: "ready" | "reserved" | "unknown" | "accepted" | "finished",
  owner: string,
  actor: string,
  digest: string,
  approved: string,
) {
  if (!actor || actor !== owner) return "deny";
  if (state === "reserved" || state === "unknown") return "reconcile";
  if (state === "accepted" || state === "finished") return "show-status";
  return digest && digest === approved ? "reserve" : "review";
}
