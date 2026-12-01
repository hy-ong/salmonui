/** A family of a regional pack: its own keys over those of its base pack. */
export function mergeFamily<T extends object>(base: T, delta: Partial<T>): T {
  return Object.freeze({ ...base, ...delta });
}
