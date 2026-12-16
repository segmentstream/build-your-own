// Local decision with synthetic inputs. Supply validated values from the action.
export function splitCost(total: bigint, weights: bigint[]) {
  if (weights.some((w) => w < 0n)) return null;
  const sum = weights.reduce((a, b) => a + b, 0n);
  const shares = weights.map((w) => (sum ? (total * w) / sum : 0n));
  return { shares, residual: total - shares.reduce((a, b) => a + b, 0n) };
}
