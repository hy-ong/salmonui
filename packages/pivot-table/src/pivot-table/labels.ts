// Display text of the labels the engine writes into header nodes and
// members. Only the engine's English defaults are replaced, and only for
// display: keys, paths, filters, sorting and saved state keep the engine's
// values, and a label of a custom engine stays as it is. Works the same for
// local, Worker and custom engines, since it reads only the node.

import type { PivotHeaderNode } from '@salmonui/pivot-table/engine';

/** The engine's default labels; also the English text of these keys. */
export const ENGINE_LABELS = {
  blank: '(Blank)',
  subtotalLabel: '{label} Total',
  grandTotalLabel: 'Grand Total',
} as const;

const TOTAL_SUFFIX = ' Total';

/** Text lookup of the engine labels (`PivotText` is one). */
export type LabelText = (key: keyof typeof ENGINE_LABELS, params?: { readonly label: string }) => string;

/** Whether a label is the engine's default for the blank member (key `null`); a member whose value is the text "(Blank)" is not blank. */
export const isBlank = (key: unknown, label: string): boolean => key === null && label === ENGINE_LABELS.blank;

/** A member label, the blank member's from the catalog. */
export const blankLabel = (key: unknown, label: string, text: LabelText): string => (isBlank(key, label) ? text('blank') : label);

/** A header label with the engine's blank, subtotal and grand total defaults from the catalog. */
export function displayLabel({ kind, path, label }: PivotHeaderNode, text: LabelText): string {
  if (kind === 'grandTotal') return label === ENGINE_LABELS.grandTotalLabel ? text('grandTotalLabel') : label;
  if (kind !== 'subtotal') return kind === 'member' ? blankLabel(path?.at(-1), label, text) : label;
  return label.endsWith(TOTAL_SUFFIX) ? text('subtotalLabel', { label: blankLabel(path.at(-1), label.slice(0, -TOTAL_SUFFIX.length), text) }) : label;
}
