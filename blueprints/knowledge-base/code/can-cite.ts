// Local decision with synthetic inputs. Supply validated values from the action.
export function canCite(sources: string[], permitted: Set<string>, expired: Set<string>) {
  return sources.length > 0 && sources.every((id) => permitted.has(id) && !expired.has(id));
}
