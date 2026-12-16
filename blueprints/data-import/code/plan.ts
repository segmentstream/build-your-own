// Local decision with synthetic inputs. Supply validated values from the action.
export function plan(existing: Map<string, string>, key: string, digest: string) {
  if (!key || !digest) return "reject";
  if (!existing.has(key)) return "insert";
  return existing.get(key) === digest ? "skip" : "conflict";
}
