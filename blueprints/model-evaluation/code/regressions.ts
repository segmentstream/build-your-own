// Local decision with synthetic inputs. Supply validated values from the action.
export function regressions(baseline: Map<string, boolean>, candidate: Map<string, boolean>) {
  return [...baseline]
    .filter(([id, pass]) => !candidate.has(id) || (pass && !candidate.get(id)))
    .map(([id]) => id);
}
