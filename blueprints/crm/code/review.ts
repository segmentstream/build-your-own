// Evaluate inside the action after loading and locking the deal and the delivery record.
// Keys are server-side snapshots. A draft must never choose its own authorisation flags.
type Revision = {
  deal: string; revision: number; channel: string; thread: string; recipientSet: string;
  attachmentDigest: string; bodyDigest: string;
};
type Review = {
  reviewed: Revision; current: Revision; verified: boolean; mayApprove: boolean;
  newerMessage: boolean; staffTookOver: boolean;
  delivery: "none" | "reserved" | "unknown" | "sent";
};

export function nextStep(r: Review) {
  if (!r.verified || !r.mayApprove) return "deny";
  if (r.delivery === "sent") return "already sent";
  if (r.delivery !== "none") return "reconcile";
  if (r.staffTookOver || r.newerMessage) return "supersede";
  for (const field of Object.keys(r.reviewed) as (keyof Revision)[]) {
    if (r.reviewed[field] !== r.current[field]) return "review again";
  }
  return "reserve delivery";
}
