// Local decision with synthetic inputs. Supply validated values from the action.
export function committed(base: bigint, changes: [bigint, boolean][]) {
  return changes.reduce((sum, [delta, signed]) => (signed ? sum + delta : sum), base);
}
