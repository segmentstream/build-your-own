// Local decision with synthetic inputs. Supply validated values from the action.
export function voided(ordered: bigint, prepared: bigint) {
  if (ordered < 0n || prepared < 0n || prepared > ordered) return null;
  return { release: ordered - prepared, waste: prepared };
}
