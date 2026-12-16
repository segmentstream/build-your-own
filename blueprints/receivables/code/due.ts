// Local decision with synthetic inputs. Supply validated values from the action.
export function due(
  day: number,
  deadline: number,
  open: bigint,
  disputed: boolean,
  promised: number | null,
) {
  return open > 0n && !disputed && day > Math.max(deadline, promised ?? deadline);
}
