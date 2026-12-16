// Local decision with synthetic inputs. Supply validated values from the action.
export function promote(capacity: number, occupied: number, waiting: string[], active: Set<string>) {
  if (occupied < 0 || occupied >= capacity) return null;
  return waiting.find((id) => active.has(id)) ?? null;
}
