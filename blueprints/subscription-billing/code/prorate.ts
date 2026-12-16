// Local decision with synthetic inputs. Supply validated values from the action.
export function prorate(before: bigint, after: bigint, remaining: bigint, duration: bigint) {
  if (duration <= 0n || remaining < 0n || remaining > duration || before < 0n || after < 0n) return null;
  return ((after - before) * remaining) / duration;
}
