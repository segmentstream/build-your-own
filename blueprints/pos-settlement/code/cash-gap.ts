// Local decision with synthetic inputs. Supply validated values from the action.
export function cashGap(opening: bigint, cashEvents: bigint[], counted: bigint) {
  return counted - cashEvents.reduce((sum, delta) => sum + delta, opening);
}
