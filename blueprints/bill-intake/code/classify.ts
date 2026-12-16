// Local decision with synthetic inputs. Supply validated values from the action.
export function classify(sameBytes: boolean, sameBusinessKey: boolean, sameTotal: boolean) {
  if (sameBytes) return "duplicate";
  if (!sameBusinessKey) return "candidate";
  return sameTotal ? "compare-copies" : "investigate";
}
