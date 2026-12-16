// Local decision with synthetic inputs. Supply validated values from the action.
export function renewal(daysLeft: number, lead: number, confirmed: boolean) {
  if (confirmed) return "recorded";
  if (daysLeft < 0) return "urgent-review";
  return daysLeft <= lead ? "prepare" : "wait";
}
