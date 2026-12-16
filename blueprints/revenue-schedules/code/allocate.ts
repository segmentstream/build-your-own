// Local decision with synthetic inputs. Supply validated values from the action.
export function allocate(total: bigint, periods: number) {
  if (!Number.isSafeInteger(periods) || periods < 1 || periods > 600 || total < 0n) return null;
  const base = total / BigInt(periods);
  return Array.from(
    { length: periods },
    (_, i) => base + (i === periods - 1 ? total % BigInt(periods) : 0n),
  );
}
