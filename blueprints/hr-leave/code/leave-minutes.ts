// Local decision with synthetic inputs. Supply validated values from the action.
export function leaveMinutes(schedule: number[], holidays: Set<number>) {
  if (!schedule.every((n) => Number.isInteger(n) && n >= 0 && n <= 1440)) return null;
  return schedule.reduce((sum, n, i) => sum + (holidays.has(i) ? 0 : n), 0);
}
