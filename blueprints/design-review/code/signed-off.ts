// Local decision with synthetic inputs. Supply validated values from the action.
export function signedOff(
  required: string[],
  approvals: Map<string, string>,
  digest: string,
  blockers: number,
) {
  return (
    !!digest &&
    blockers === 0 &&
    required.length > 0 &&
    required.every((id) => approvals.get(id) === digest)
  );
}
