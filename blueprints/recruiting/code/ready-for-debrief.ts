// Local decision with synthetic inputs. Supply validated values from the action.
export function readyForDebrief(panel: string[], submitted: string[]) {
  const seen = new Set(submitted);
  return panel.length > 0 && panel.every((id) => seen.has(id));
}
