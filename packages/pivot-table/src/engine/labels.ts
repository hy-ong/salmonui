// Display text of the labels the engine writes into header nodes and
// members. Only the engine's English defaults are replaced, and only for
// display: keys, paths, filters, sorting and saved state keep the engine's
// values, and a label of a custom engine stays as it is. Works the same for
// local, Worker and custom engines, since it reads only the node and the model.

import { BLANK_LABEL, levelNames, OUT_OF_RANGE } from './fields.js';
import type { Json, PivotHeaderNode, PivotModel } from './types.js';

/** @internal The engine's default labels; also the English text of these locale keys. */
export const ENGINE_LABELS = {
  blank: BLANK_LABEL,
  outOfRange: OUT_OF_RANGE,
  quarterLabel: 'Q{quarter}',
  quarterYearLabel: 'Q{quarter} {year}',
  subtotalLabel: '{label} Total',
  grandTotalLabel: 'Grand Total',
} as const;

/** @internal */
export type LabelText = (key: keyof typeof ENGINE_LABELS, params?: Readonly<Record<string, string | number>>) => string;

/** @internal Label lookup without the component catalog (chart adapters). */
export const createLabelText =
  (overrides: { readonly [K in keyof typeof ENGINE_LABELS]?: string | undefined } | undefined): LabelText =>
  (key, params) =>
    (overrides?.[key] ?? ENGINE_LABELS[key]).replace(/\{(\w+)\}/g, (match, name: string) => String(params?.[name] ?? match));

const TOTAL_SUFFIX = ' Total';

/**
 * @internal A member label. The key tells the engine's members from data with the same text: `null` is the blank
 * member, and out of range and quarter members exist only in a date grouping (`isDate`).
 */
export function memberText(key: Json | undefined, label: string, isDate: () => boolean | undefined, text: LabelText): string {
  if (key === null) return label === BLANK_LABEL ? text('blank') : label;
  if (key === OUT_OF_RANGE) return label === key && isDate() ? text('outOfRange') : label;
  if (typeof key !== 'number' || label[0] !== 'Q' || !isDate()) return label;
  if (label === `Q${key}`) return text('quarterLabel', { quarter: key });
  const quarter = key % 10;
  const year = Math.floor(key / 10);
  return label === `Q${quarter} ${year}` ? text('quarterYearLabel', { quarter, year }) : label;
}

/** @internal Whether a level of an axis is a part of a date grouping. */
export const isDateLevel = (model: PivotModel, axis: 'rows' | 'columns', level: number): boolean | undefined =>
  model[axis].flatMap(({ field }) => levelNames(field, model.groups[field]).map(() => model.groups[field]?.kind === 'date'))[level];

/** @internal A header label with the engine's member, subtotal and grand total defaults replaced. */
export function headerText({ kind, axis, path, label }: PivotHeaderNode, model: PivotModel, text: LabelText): string {
  if (kind === 'grandTotal') return label === ENGINE_LABELS.grandTotalLabel ? text('grandTotalLabel') : label;
  const member = (value: string): string => memberText(path?.at(-1), value, () => isDateLevel(model, axis, path.length - 1), text);
  if (kind === 'subtotal') return label.endsWith(TOTAL_SUFFIX) ? text('subtotalLabel', { label: member(label.slice(0, -TOTAL_SUFFIX.length)) }) : label;
  return kind === 'member' ? member(label) : label;
}
