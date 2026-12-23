// Pasted range text of the range pickers. No React, no DOM.

// Dates contain '-' and '/': a separator surrounded by space first, then a dash or '~', then '/'.
const SPLITS: readonly RegExp[] = [/\s+(?:–|—|-|~|\/|to|bis|à|a)\s+/i, /\s*[–—~]\s*/, /\s*\/\s*/];

/** Splits pasted range text on the first separator that leaves exactly two parts. */
export function splitRangeText(text: string, separator?: string): [string, string] | null {
  const t = text.trim();
  const own = separator?.trim();
  for (const by of own ? [separator as string, own, ...SPLITS] : SPLITS) {
    const parts = t.split(by);
    if (parts.length === 2) return [(parts[0] as string).trim(), (parts[1] as string).trim()];
  }
  return null;
}
