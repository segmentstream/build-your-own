// Local decision with synthetic inputs. Supply validated values from the action.
export function adjustment(net: bigint, rate: bigint, credited: bigint) {
  if (net < 0n || credited < 0n || rate < 0n || rate > 10000n) return null;
  return (net * rate) / 10000n - credited;
}
