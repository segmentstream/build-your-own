// Local decision with synthetic inputs. Supply validated values from the action.
export function requiredUnits(demand: bigint, yieldUnits: bigint, perBatch: bigint) {
  if (demand < 0n || yieldUnits <= 0n || perBatch <= 0n) return null;
  return ((demand + yieldUnits - 1n) / yieldUnits) * perBatch;
}
