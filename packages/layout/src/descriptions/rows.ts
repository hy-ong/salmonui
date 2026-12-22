// Pure row arithmetic of Descriptions.

/**
 * The effective span of every item when the list has `columns` columns. Items
 * are placed in order. One wider than what is left of its row shrinks to fit
 * and ends the row; `'filled'` takes the rest of its row. The last item of an
 * unfinished last row is widened to fill it.
 */
export function resolveSpans(items: readonly { readonly span?: number | 'filled' | undefined }[], columns: number): number[] {
  const width = Math.max(1, Math.floor(columns) || 1);
  let left = width;
  const spans = items.map(({ span = 1 }) => {
    const taken = span === 'filled' ? left : Math.min(Math.max(1, Math.floor(span) || 1), left);
    left = left - taken || width;
    return taken;
  });
  if (left !== width) spans[spans.length - 1]! += left;
  return spans;
}
