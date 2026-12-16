// Local decision with synthetic inputs. Supply validated values from the action.
export function credits(total: number, consumed: number, held: number) {
  if (![total, consumed, held].every((n) => Number.isSafeInteger(n) && n >= 0)) return null;
  const left = total - consumed - held;
  return left >= 0 ? left : null;
}
