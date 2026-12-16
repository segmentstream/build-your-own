// Local decision with synthetic inputs. Supply validated values from the action.
export function qualifies(scores: number[], mandatory: number[]) {
  return (
    scores.length > 0 &&
    scores.every((n) => n >= 0 && n <= 5) &&
    mandatory.every((i) => scores[i] >= 4) &&
    scores.reduce((a, b) => a + b, 0) >= scores.length * 4
  );
}
