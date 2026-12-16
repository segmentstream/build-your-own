// Local decision with synthetic inputs. Supply validated values from the action.
export function canBrief(
  actor: string,
  recipient: string,
  surface: "private" | "group",
  accounts: readonly [boolean, boolean],
  scheduled: boolean,
  background: readonly [boolean, boolean],
) {
  return (
    !!actor &&
    actor === recipient &&
    surface === "private" &&
    accounts[0] === true &&
    accounts[1] === true &&
    (scheduled === false || (background[0] === true && background[1] === true))
  );
}
