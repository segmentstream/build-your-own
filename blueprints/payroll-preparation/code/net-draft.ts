// Local decision with synthetic inputs. Supply validated values from the action.
export function netDraft(gross: bigint, deductions: bigint[]) {
  if (gross < 0n || deductions.some((x) => x < 0n)) return null;
  const net = deductions.reduce((v, x) => v - x, gross);
  return net >= 0n ? net : null;
}
