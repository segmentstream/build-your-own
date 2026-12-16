// Local decision with synthetic inputs. Supply validated values from the action.
export function ticketState(
  current: "open" | "checking" | "closed",
  event: "linked" | "verified" | "confirmed" | "failed",
) {
  if (event === "failed") return "open";
  if (event === "verified" && current === "open") return "checking";
  if (event === "confirmed" && current === "checking") return "closed";
  return current;
}
