// Local decision with synthetic inputs. Supply validated values from the action.
export function minutes(start: number, end: number, unpaid: number) {
  const elapsed = end - start;
  return [start, end, elapsed, unpaid].every(Number.isSafeInteger) &&
    elapsed > 0 &&
    unpaid >= 0 &&
    unpaid <= elapsed
    ? elapsed - unpaid
    : null;
}
