// Local decision with synthetic inputs. Supply validated values from the action.
export function fits(
  width: number,
  depth: number,
  roomWidth: number,
  roomDepth: number,
  rotate: boolean,
) {
  if (![width, depth, roomWidth, roomDepth].every((n) => Number.isSafeInteger(n) && n > 0)) return false;
  return rotate ? depth <= roomWidth && width <= roomDepth : width <= roomWidth && depth <= roomDepth;
}
