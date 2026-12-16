// Local decision with synthetic inputs. Supply validated values from the action.
export function unseen(events: [string, string][], seen: [string, string][]) {
  const keys = new Set(seen.map((pair) => JSON.stringify(pair)));
  return events.filter((pair) => {
    const key = JSON.stringify(pair);
    if (keys.has(key)) return false;
    keys.add(key);
    return true;
  });
}
