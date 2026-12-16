// Local decision with synthetic inputs. Supply validated values from the action.
export function escalate(
  now: number,
  due: number,
  state: "open" | "acknowledged" | "resolved",
  level: number,
  sent: readonly number[],
) {
  return state === "open" && now >= due && !sent.includes(level);
}
