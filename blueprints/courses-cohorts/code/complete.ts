// Local decision with synthetic inputs. Supply validated values from the action.
export function complete(required: string[], done: string[], active: boolean) {
  const passed = new Set(done);
  return active && required.length > 0 && required.every((id) => passed.has(id));
}
