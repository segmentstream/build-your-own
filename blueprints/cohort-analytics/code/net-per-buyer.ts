// Local decision with synthetic inputs. Supply validated values from the action.
export function netPerBuyer(amounts: bigint[], cohortSize: bigint) {
  if (cohortSize <= 0n) return null;
  return { net: amounts.reduce((a, b) => a + b, 0n), buyers: cohortSize };
}
