// Local decision with synthetic inputs. Supply validated values from the action.
export function missing(required: string[], completed: string[]) {
  const done = new Set(completed);
  return [...new Set(required)].filter((step) => !done.has(step));
}
