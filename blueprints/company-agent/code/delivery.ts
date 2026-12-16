// The approval snapshot and current record must come from trusted workspace reads.
// outputHash is recomputed after reopening the saved file.
type Output = { project: string; revision: number; outputHash: string; destination: string };
export function delivery(approved: Output, current: Output | null, allowed: boolean, cancelled: boolean) {
  if (cancelled || !allowed) return "stop";
  if (!current || !current.outputHash) return "recover original job";
  if (approved.project !== current.project || approved.revision !== current.revision ||
      approved.outputHash !== current.outputHash || approved.destination !== current.destination) {
    return "new approval";
  }
  return "ready";
}
