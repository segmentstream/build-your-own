// Local decision with synthetic inputs. Supply validated values from the action.
export function fitsRoute(
  previousEnd: number,
  travelIn: number,
  start: number,
  end: number,
  travelOut: number,
  nextStart: number,
) {
  return (
    travelIn >= 0 &&
    travelOut >= 0 &&
    previousEnd + travelIn <= start &&
    start < end &&
    end + travelOut <= nextStart
  );
}
