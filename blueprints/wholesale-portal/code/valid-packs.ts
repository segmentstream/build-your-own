// Local decision with synthetic inputs. Supply validated values from the action.
export function validPacks(lines: [bigint, bigint][]) {
  return (
    lines.length > 0 && lines.every(([units, pack]) => units > 0n && pack > 0n && units % pack === 0n)
  );
}
