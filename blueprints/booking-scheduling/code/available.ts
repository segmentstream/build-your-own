// Local decision with synthetic inputs. Supply validated values from the action.
export function available(start: number, end: number, busy: readonly [number, number][]) {
  const valid = (a: number, b: number) => Number.isSafeInteger(a) && Number.isSafeInteger(b) && a < b;
  return valid(start, end) && busy.every(([a, b]) => valid(a, b) && (end <= a || start >= b));
}
