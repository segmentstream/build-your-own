// Local decision with synthetic inputs. Supply validated values from the action.
export function reorder(onHand: bigint, held: bigint, inbound: bigint, target: bigint) {
  if ([onHand, held, inbound, target].some((n) => n < 0n) || held > onHand) return null;
  const gap = target - (onHand - held + inbound);
  return gap > 0n ? gap : 0n;
}
