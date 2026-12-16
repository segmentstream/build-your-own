// Local decision with synthetic inputs. Supply validated values from the action.
export function clearance(expected: string, roster: string, unresolved: number, approved: boolean) {
  return !!roster && expected === roster && unresolved === 0 && approved;
}
