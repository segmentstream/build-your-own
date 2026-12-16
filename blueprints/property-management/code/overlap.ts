// Local decision with synthetic inputs. Supply validated values from the action.
export function overlap(start: number, end: number, otherStart: number, otherEnd: number) {
  if (end <= start || otherEnd <= otherStart) return null;
  return Math.max(start, otherStart) < Math.min(end, otherEnd);
}
