// Local decision with synthetic inputs. Supply validated values from the action.
export function reconciles(
  opening: bigint,
  movements: Map<string, bigint>,
  expectedCount: number,
  closing: bigint,
) {
  return (
    movements.size === expectedCount &&
    [...movements.values()].reduce((a, b) => a + b, opening) === closing
  );
}
