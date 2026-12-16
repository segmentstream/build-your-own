// A declared host is a grouping key. A current vendor range check supplies the badge.
export function badge(rangeCheck: boolean | null, fresh: boolean) {
  if (!fresh || rangeCheck === null) return "unchecked";
  return rangeCheck ? "verified" : "mismatch";
}
