// Local decision with synthetic inputs. Supply validated values from the action.
export function download(
  buyer: string,
  actor: string,
  state: "paid" | "refunded",
  now: number,
  expires: number,
) {
  return !!actor && buyer === actor && state === "paid" && now < expires;
}
