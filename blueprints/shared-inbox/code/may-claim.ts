// Local decision with synthetic inputs. Supply validated values from the action.
export function mayClaim(
  actor: string,
  owner: string,
  reviewed: number,
  latest: number,
  destination: string,
  approved: string,
) {
  return !!actor && actor === owner && reviewed === latest && !!destination && destination === approved;
}
