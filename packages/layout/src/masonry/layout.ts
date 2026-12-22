// Masonry placement, without the DOM: every item goes to the shortest column
// (the first one on a tie), or to the column it asks for.

export interface MasonryPlacement {
  readonly column: number;
  /** Block offset of the item from the top of the content box, px. */
  readonly top: number;
}

/**
 * Places items of the given `heights` into `count` columns, in order. A
 * requested column past the last one becomes the last one. `height` is the
 * height of the tallest column.
 */
export function arrangeMasonry(
  heights: readonly number[],
  requested: readonly (number | undefined)[],
  count: number,
  rowGap: number,
): { readonly placements: MasonryPlacement[]; readonly height: number } {
  // The top of the next item of each column: its height plus one trailing gap.
  const next = new Array<number>(count).fill(0);
  const placements = heights.map((height, index) => {
    const wanted = requested[index];
    const column = wanted === undefined ? next.indexOf(Math.min(...next)) : Math.min(wanted, count - 1);
    const top = next[column] ?? 0;
    next[column] = top + height + rowGap;
    return { column, top };
  });
  return { placements, height: Math.max(0, Math.max(...next) - rowGap) };
}
