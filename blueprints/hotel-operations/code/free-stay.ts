// Local decision with synthetic inputs. Supply validated values from the action.
export function freeStay(arrival: number, departure: number, occupied: number[]) {
  return (
    Number.isInteger(arrival) &&
    Number.isInteger(departure) &&
    departure > arrival &&
    occupied.every((day) => day < arrival || day >= departure)
  );
}
