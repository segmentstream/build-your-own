// Local decision with synthetic inputs. Supply validated values from the action.
export function visible(now: number, editions: { id: string; start: number; approved: boolean }[]) {
  return (
    editions.filter((e) => e.approved && e.start <= now).sort((a, b) => b.start - a.start)[0]?.id ?? null
  );
}
