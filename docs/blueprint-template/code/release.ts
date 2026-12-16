// Replace this starter rule with a decision from your blueprint.
export function mayRelease(current: number, approved: number | null, authorised: boolean) {
  return authorised && approved !== null && approved === current;
}
