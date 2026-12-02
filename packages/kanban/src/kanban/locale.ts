import { formatMessage, type LocaleMessage } from '@salmonui/core/internal/dates/text';

/** One sentence per board kind (`position`, `addCard`); `{column}` and `{lane}` are the labels alone. */
export interface KanbanLaneText {
  /** Boards with swimlanes. */
  readonly withLane: LocaleMessage;
  /** Boards without swimlanes: no `{lane}`. */
  readonly withoutLane: LocaleMessage;
}

/** Static texts of `Kanban`; `{param}` templates, and plural forms where a message has a `{count}`. Plain JSON, safe to pass from a server component. */
export interface KanbanLocaleText {
  /** `aria-roledescription` of the board grid. */
  readonly board: string;
  /** `aria-roledescription` of a card. */
  readonly card: string;
  /** `{count}`: accessible card count of a column or swimlane. */
  readonly count: LocaleMessage;
  /** `{min}`: WIP minimum shown in the column header. */
  readonly limitMin: string;
  /** `{max}`: WIP maximum shown in the column header. */
  readonly limitMax: string;
  /** `{column}`, `{max}`, `{count}`: announced when a column goes over its maximum. */
  readonly overLimit: LocaleMessage;
  /** `{column}`, `{min}`, `{count}`: announced when a column goes under its minimum. */
  readonly underLimit: LocaleMessage;
  /** `{column}` */
  readonly collapse: string;
  /** `{column}` */
  readonly expand: string;
  /**
   * Accessible name of an add button. In a single message `{column}` is the column (with swimlanes: the column,
   * `, ` and the swimlane label); pass `{ withLane, withoutLane }` to word both sentences yourself (`{column}`, `{lane}`).
   */
  readonly addCard: LocaleMessage | KanbanLaneText;
  /** Visually hidden row header of a column's card list. `{column}`, `{cards}` (the `count` text), `{count}`. */
  readonly cellLabel: LocaleMessage;
  /** The same in a swimlane: also `{lane}`. */
  readonly cellLabelLane: LocaleMessage;
  /** The same under a stacked header: also `{group}`. */
  readonly cellLabelGroup: LocaleMessage;
  /** The same with both: also `{group}`, `{lane}`. */
  readonly cellLabelGroupLane: LocaleMessage;
  /** Visible text of an add button. */
  readonly add: string;
  readonly unassigned: string;
  readonly empty: string;
  readonly loading: string;
  readonly loadError: string;
  readonly writeError: string;
  /** Description of every draggable card. */
  readonly dragInstructions: string;
  /** `{card}`, `{position}` */
  readonly lifted: string;
  /**
   * `{column}`, `{lane}`, `{index}`, `{count}`. In a single message `{lane}` is `, ` and the swimlane label
   * (empty without swimlanes); pass `{ withLane, withoutLane }` to word both sentences yourself.
   */
  readonly position: LocaleMessage | KanbanLaneText;
  /** `{card}`, `{position}` */
  readonly dropped: string;
  /** `{card}` */
  readonly cancelled: string;
  /** Mobile column picker label. */
  readonly columnPicker: string;
  /** `{column}`: the column grip button with `columnsReorderable`. */
  readonly moveColumn: string;
  /** `{column}`, `{index}`, `{count}` */
  readonly columnMoved: LocaleMessage;
  readonly editTitle: string;
  readonly newTitle: string;
  readonly save: string;
  readonly cancel: string;
  readonly delete: string;
  /** `{label}` */
  readonly required: string;
  /** Labels of the default editor fields. */
  readonly fieldHeader: string;
  readonly fieldContent: string;
  readonly fieldColumn: string;
  readonly fieldSwimlane: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly kanban?: Partial<KanbanLocaleText> | undefined;
  }
}

export const KANBAN_DEFAULT_LOCALE_TEXT: Readonly<Record<keyof KanbanLocaleText, string>> = Object.freeze({
  board: 'board',
  card: 'card',
  count: '{count} cards',
  limitMin: 'Min {min}',
  limitMax: 'Max {max}',
  overLimit: '{column} is over its limit of {max} ({count} cards)',
  underLimit: '{column} is under its minimum of {min} ({count} cards)',
  collapse: 'Collapse {column}',
  expand: 'Expand {column}',
  addCard: 'Add card to {column}',
  cellLabel: '{column}, {cards}',
  cellLabelLane: '{column}, {lane}, {cards}',
  cellLabelGroup: '{group}: {column}, {cards}',
  cellLabelGroupLane: '{group}: {column}, {lane}, {cards}',
  add: 'Add card',
  unassigned: 'Unassigned',
  empty: 'No cards',
  loading: 'Loading…',
  loadError: 'Failed to load cards',
  writeError: 'The change could not be saved',
  dragInstructions: 'Press Space to pick up. Arrow keys move, Space drops, Escape cancels.',
  lifted: 'Picked up {card}. {position}',
  position: '{column}{lane}, position {index} of {count}',
  dropped: '{card} dropped. {position}',
  cancelled: 'Move cancelled, {card} returned',
  columnPicker: 'Column',
  moveColumn: 'Move column {column}',
  columnMoved: '{column} moved to position {index} of {count}',
  editTitle: 'Edit card',
  newTitle: 'New card',
  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  required: '{label} is required',
  fieldHeader: 'Title',
  fieldContent: 'Description',
  fieldColumn: 'Column',
  fieldSwimlane: 'Swimlane',
});

/** Plural form (by `count`, for `locale`) and `{param}` substitution. */
export const formatKanbanText: typeof formatMessage = formatMessage;

type Params = Readonly<Record<string, string | number>>;

/** A message that may have a sentence with and one without a swimlane (`lane` null); a single message gets `single` over `params`. */
export function formatKanbanLane(message: LocaleMessage | KanbanLaneText, lane: string | null, params: Params, single: Params, locale?: string): string {
  if (typeof message === 'object' && 'withLane' in message) return lane === null ? formatMessage(message.withoutLane, params, locale) : formatMessage(message.withLane, { ...params, lane }, locale);
  return formatMessage(message, { ...params, ...single }, locale);
}

/** The row header text of a cell; an empty `group` or `lane` is left out, like an empty column or count text. */
export function formatKanbanCell(text: KanbanLocaleText, group: string, column: string, lane: string, count: number, locale?: string): string {
  const cards = formatMessage(text.count, { count }, locale);
  if (!cards || (!column && !group)) return [group ? `${group}: ${column}` : column, lane, cards].filter(Boolean).join(', ');
  return formatMessage(text[`cellLabel${group ? 'Group' : ''}${lane ? 'Lane' : ''}`], { group, column, lane, cards, count }, locale);
}
