// Local decision with synthetic inputs. Supply validated values from the action.
export function canIssue(
  approved: readonly string[],
  current: readonly string[],
  licensed: boolean,
  permitted: boolean,
) {
  // Ordered manifest of model, room choices and drawing package digests.
  return (
    licensed &&
    permitted &&
    approved.length === 3 &&
    current.length === 3 &&
    [0, 1, 2].every((i) => !!current[i]?.trim() && current[i] === approved[i])
  );
}
