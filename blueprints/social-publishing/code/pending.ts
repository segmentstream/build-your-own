// Local decision with synthetic inputs. Supply validated values from the action.
export function pending(accounts: string[], delivered: string[], uncertain: string[]) {
  const hold = new Set([...delivered, ...uncertain]);
  return [...new Set(accounts)].filter((id) => !hold.has(id));
}
