const OFFSET_THRESHOLD = 0.0002;

export function isSamePosition(a: [number, number], b: [number, number]) {
  return (
    Math.abs(a[0] - b[0]) < OFFSET_THRESHOLD &&
    Math.abs(a[1] - b[1]) < OFFSET_THRESHOLD
  );
}

export function offsetPosition(pos: [number, number]): [number, number] {
  return [pos[0] - 0.00015, pos[1] + 0.00025];
}