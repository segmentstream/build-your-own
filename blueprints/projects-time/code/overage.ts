// Local decision with synthetic inputs. Supply validated values from the action.
export function overage(included: number, previous: number, added: number) {
  if (![included, previous, added, previous + added].every((n) => Number.isSafeInteger(n) && n >= 0))
    return null;
  return Math.max(0, previous + added - included) - Math.max(0, previous - included);
}
