// Local decision with synthetic inputs. Supply validated values from the action.
export function route(owner: string | null, matches: [string, number][]) {
  if (owner) return owner;
  const best = Math.max(...matches.map(([, rank]) => rank));
  const winners = new Set(matches.filter(([, rank]) => rank === best).map(([id]) => id));
  return winners.size === 1 ? [...winners][0] : null;
}
