// Local decision with synthetic inputs. Supply validated values from the action.
export function present(
  active: boolean,
  approved: number,
  current: number,
  now: number,
  expires: number,
) {
  return active && approved === current && now < expires;
}
