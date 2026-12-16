// Local decision with synthetic inputs. Supply validated values from the action.
export function remaining(ordered: bigint, shipped: bigint, cancelled: bigint) {
  if (ordered <= 0n || shipped < 0n || cancelled < 0n || shipped + cancelled > ordered) return null;
  return ordered - shipped - cancelled;
}
