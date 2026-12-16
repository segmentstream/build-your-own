// Local decision with synthetic inputs. Supply validated values from the action.
export function eligible(
  partner: string,
  buyer: string,
  intro: number,
  start: number,
  end: number,
  sale: number,
) {
  return !!partner && !!buyer && partner !== buyer && start <= intro && intro <= sale && sale < end;
}
