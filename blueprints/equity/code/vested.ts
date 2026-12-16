// Local decision with synthetic inputs. Supply validated values from the action.
export function vested(units: bigint, elapsed: bigint, cliff: bigint, term: bigint) {
  if (units < 0n || cliff < 0n || term <= 0n || cliff > term) return null;
  if (elapsed < cliff) return 0n;
  return elapsed >= term ? units : (units * elapsed) / term;
}
