// Local decision with synthetic inputs. Supply validated values from the action.
export function reserve(limit: bigint, used: bigint, held: bigint, ask: bigint, self: boolean) {
  return !self && used >= 0n && held >= 0n && ask > 0n && used + held + ask <= limit;
}
