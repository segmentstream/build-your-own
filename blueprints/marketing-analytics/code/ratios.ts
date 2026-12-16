// Oracle for a small warehouse fixture. Production queries use named model metrics.
// Input has one final row per order and allocations already split by attribution model.
type Money = { currency: string; minor: number };
type Dated = Money & { day: string };
type Allocation = Money & { model: "first" | "last"; clickDay: string | null; paid: boolean };

export function ratios(day: string, currency: string, model: Allocation["model"],
  costs: Dated[], orders: Dated[], allocations: Allocation[]) {
  const total = (rows: Money[]) => rows.filter(r => r.currency === currency).reduce((sum, r) => {
    if (!Number.isSafeInteger(r.minor) || !Number.isSafeInteger(sum + r.minor)) throw new Error("Invalid money");
    return sum + r.minor;
  }, 0);
  const spend = total(costs.filter(c => c.day === day));
  const paid = total(allocations.filter(a => a.model === model && a.paid && a.clickDay === day));
  const net = total(orders.filter(o => o.day === day));
  return { paidRoas: spend > 0 ? paid / spend : null, mer: spend > 0 ? net / spend : null };
}
