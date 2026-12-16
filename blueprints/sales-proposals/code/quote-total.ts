// Local decision with synthetic inputs. Supply validated values from the action.
export function quoteTotal(lines: readonly [bigint, bigint, bigint][], now: number, expires: number) {
  if (!lines.length || !(now < expires)) return null;
  let total = 0n;
  for (const [units, available, price] of lines) {
    if (units <= 0n || units > available || price < 0n) return null;
    total += units * price;
  }
  return total;
}
