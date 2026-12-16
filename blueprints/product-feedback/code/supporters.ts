// Local decision with synthetic inputs. Supply validated values from the action.
export function supporters(first: string[], second: string[]) {
  return new Set([...first, ...second].filter(Boolean)).size;
}
