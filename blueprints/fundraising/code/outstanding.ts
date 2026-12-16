// Local decision with synthetic inputs. Supply validated values from the action.
export function outstanding(promised: bigint, settled: bigint[]) {
  const balance = promised - settled.reduce((a, b) => a + b, 0n);
  return balance > 0n ? balance : 0n;
}
