// Each page already matches account, party, direction, reference and currency.
// null represents a missing page. A result is a proposal awaiting approval.
export function uniqueMatch(amount: number, pages: Iterable<{ id: string; remaining: number }[] | null>) {
  let candidate: string | undefined;
  for (const page of pages) {
    if (!page) return undefined;
    for (const row of page) {
      if (row.remaining !== amount) continue;
      if (candidate !== undefined) return undefined;
      candidate = row.id;
    }
  }
  return candidate;
}
