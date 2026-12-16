// Local decision with synthetic inputs. Supply validated values from the action.
export function currentReport(
  expected: number,
  reported: number,
  worker: string,
  reporter: string,
  done: boolean,
) {
  return !done && !!worker && worker === reporter && expected === reported;
}
